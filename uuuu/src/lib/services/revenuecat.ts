import { Platform } from "react-native";
import Purchases from "react-native-purchases";
import RevenueCatUI, {
  PAYWALL_RESULT,
} from "react-native-purchases-ui";

export const PRO_ENTITLEMENT = "pro";

export function getRevenueCatApiKey() {
  if (Platform.OS !== "android" && Platform.OS !== "ios") {
    return undefined;
  }

  const testKey = process.env.EXPO_PUBLIC_REVENUECAT_TEST_KEY;

  if (__DEV__ && testKey) {
    return testKey;
  }

  return Platform.OS === "android"
    ? process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY
    : process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY;
}

let queue: Promise<unknown> = Promise.resolve();

function runForUser<T>(
  userId: string,
  operation: () => Promise<T>
): Promise<T> {
  const task = queue.then(async () => {
    const apiKey = getRevenueCatApiKey();

    if (!apiKey) {
      throw new Error("RevenueCat is not configured.");
    }

    if (!(await Purchases.isConfigured())) {
      Purchases.configure({
        apiKey,
        appUserID: userId,
      });
    } else {
      const currentUserId = await Purchases.getAppUserID();

      if (currentUserId !== userId) {
        await Purchases.logIn(userId);
      }
    }

    return operation();
  });

  queue = task.catch(() => undefined);

  return task;
}

export function getCustomerInfo(userId: string) {
  return runForUser(userId, () =>
    Purchases.getCustomerInfo()
  );
}

export function restorePurchases(userId: string) {
  return runForUser(userId, () =>
    Purchases.restorePurchases()
  );
}

export function presentPaywall(userId: string) {
  return runForUser(userId, async () => {
    const result = await RevenueCatUI.presentPaywall();

    if (result === PAYWALL_RESULT.ERROR) {
      throw new Error("Unable to display paywall.");
    }

    return Purchases.getCustomerInfo();
  });
}