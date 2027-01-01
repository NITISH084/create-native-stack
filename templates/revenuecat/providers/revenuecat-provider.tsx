import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import type { ReactNode } from "react";
import type { CustomerInfo } from "react-native-purchases";
import { AppState } from "react-native";
import { useAuth } from "./auth-provider";

import {
  PRO_ENTITLEMENT,
  getRevenueCatApiKey,
  getCustomerInfo,
  presentPaywall,
  restorePurchases,
} from "../lib/services/revenuecat";

type RevenueCatContextType = {
  pro: boolean;
  isReady: boolean;
  isLoading: boolean;
  error: string;
  openPaywall: () => Promise<void>;
  restore: () => Promise<void>;
};

const RevenueCatContext =
  createContext<RevenueCatContextType | null>(null);

type ProviderProps = {
  children: ReactNode;
  userId: string | null;
};

function SubscriptionProvider({
  children,
  userId,
}: ProviderProps) {
  const [customerInfo, setCustomerInfo] =
    useState<CustomerInfo | null>(null);

  const [isLoading, setIsLoading] = useState(
    !!userId && !!getRevenueCatApiKey()
  );

  const [error, setError] = useState("");
  const apiKey = getRevenueCatApiKey();
  const isReady = customerInfo !== null;
  const pro = !!customerInfo?.entitlements.active[
    PRO_ENTITLEMENT
  ];

  useEffect(() => {
    if (!userId || !apiKey) return;

    let active = true;

    async function refresh() {
      if (!userId) return;

      try {
        const info = await getCustomerInfo(userId);

        if (active) {
          setCustomerInfo(info);
          setError("");
        }
      } catch (error) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load subscription."
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void refresh();

    const subscription = AppState.addEventListener(
      "change",
      (state) => {
        if (state === "active") {
          void refresh();
        }
      }
    );

    return () => {
      active = false;
      subscription.remove();
    };
  }, [userId, apiKey]);

  async function execute(
    action: (id: string) => Promise<CustomerInfo>
  ) {
    if (!userId || !isReady || isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      const info = await action(userId);
      setCustomerInfo(info);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <RevenueCatContext.Provider
      value={{
        pro,
        isReady,
        isLoading,
        error,
        openPaywall: () => execute(presentPaywall),
        restore: () => execute(restorePurchases),
      }}
    >
      {children}
    </RevenueCatContext.Provider>
  );
}

export function RevenueCatProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { session } = useAuth();

  const userId = session?.user.id ?? null;

  return (
    <SubscriptionProvider
      key={userId ?? "guest"}
      userId={userId}
    >
      {children}
    </SubscriptionProvider>
  );
}

export function useRevenueCat() {
  const context = useContext(RevenueCatContext);

  if (!context) {
    throw new Error(
      "useRevenueCat must be used within RevenueCatProvider."
    );
  }

  return context;
}