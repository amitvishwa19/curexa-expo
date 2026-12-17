import FontAwesome from "@expo/vector-icons/FontAwesome";
import {
    GoogleSignin,
    statusCodes,
} from "@react-native-google-signin/google-signin";
import axios from "axios";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Toast from "react-native-toast-message";

import { getMessaging, getToken } from "@react-native-firebase/messaging";
import { registerForPushNotificationsAsync } from "~/utils/notification";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";
import { useCurexa } from "../../providers/CurexaProvider";
import { apiUrls } from "../../utils/api";
import { saveSession } from "../../utils/authStorage";

// Must be the OAuth "Web application" client (client_type 3) from the SAME
// Google Cloud/Firebase project as google-services.json (project 129862934891).
const GOOGLE_WEB_CLIENT_ID =
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
    "129862934891-rcllni8231ng8aqlu53fvg5vtnlihip1.apps.googleusercontent.com";
const GOOGLE_IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || "";

export default function LoginScreen() {
    const router = useRouter();
    const { refreshSession } = useCurexa();
    const [email, setEmail] = useState("tester@devlomatix.com");
    const [password, setPassword] = useState("password");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    useEffect(() => {
        GoogleSignin.configure({
            webClientId: GOOGLE_WEB_CLIENT_ID,
            ...(GOOGLE_IOS_CLIENT_ID ? { iosClientId: GOOGLE_IOS_CLIENT_ID } : {}),
            offlineAccess: false,
        });
    }, []);

    const getTokens = useCallback(async () => {
        let expoPushToken, fcmToken;
        try {
            expoPushToken = await registerForPushNotificationsAsync();
        } catch { }
        try {
            fcmToken = await getToken(getMessaging());
        } catch { }
        console.log("Expo push token:", expoPushToken);
        console.log("FCM device token:", fcmToken);
        return { expoPushToken, fcmToken };
    }, []);

    const handleAuthSuccess = async (user, successMessage) => {
        await saveSession(user);
        await refreshSession();
        Toast.show({
            type: "success",
            text1: "Success",
            text2: successMessage,
        });
        router.replace("/(tabs)");
    };

    const handleLogin = async () => {
        if (!email || !password) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Please enter email and password",
            });
            return;
        }

        setLoading(true);
        try {
            const { expoPushToken, fcmToken } = await getTokens();
            const res = await axios.post(apiUrls.login, {
                email,
                password,
                deviceToken: fcmToken,
                expoPushToken,
            });

            if (res.data?.status === 200 && res.data?.user) {
                //console.log('User', res.data?.user)
                await handleAuthSuccess(res.data.user, "Login successful");
            } else {
                Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: res.data?.message || "Invalid credentials",
                });
            }
        } catch (error) {
            console.error("Login error:", error);
            Toast.show({
                type: "error",
                text1: "Error",
                text2:
                    error?.response?.data?.message ||
                    error.message ||
                    "Something went wrong. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setGoogleLoading(true);
        try {
            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
            const userInfo = await GoogleSignin.signIn();

            if (userInfo?.type === "cancelled") {
                return;
            }

            const user = userInfo?.data?.user;

            if (!user) {
                console.error(
                    "Google sign-in returned no user:",
                    JSON.stringify(userInfo),
                );
                Toast.show({
                    type: "error",
                    text1: "Google sign-in failed",
                    text2: "Could not retrieve user profile. Try reconfiguring the app.",
                });
                return;
            }

            const { expoPushToken, fcmToken } = await getTokens();
            const res = await axios.post(apiUrls.googleLogin, {
                uid: user.id,
                email: user.email,
                displayName: user.name,
                avatar: user.photo,
                provider: "google",
                deviceToken: fcmToken,
                expoPushToken,
            });

            console.log("res user data", res.data?.user);

            if (res.data?.status === 200 && res.data?.user) {
                await handleAuthSuccess(res.data.user, "Google login successful");
            } else {
                Toast.show({
                    type: "error",
                    text1: "Google login failed",
                    text2: res.data?.message || "Verification failed on server",
                });
            }
        } catch (error) {
            console.error("Google Sign In error:", error?.code, error);
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
                // user cancelled the login flow
                return;
            }
            Toast.show({
                type: "error",
                text1: "Error",
                text2:
                    error?.response?.data?.message ||
                    error.message ||
                    `Google sign-in failed (${error?.code || "unknown"})`,
            });
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <>
            <CustomInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="name@company.com"
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <CustomInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
                autoCapitalize="none"
            />

            <Pressable
                className="mb-4 self-end"
                onPress={() => router.push("./forgot-password")}
            >
                <Text className="text-sm font-semibold text-teal-700">
                    Forgot password?
                </Text>
            </Pressable>

            <CustomButton
                title={loading ? "Signing in..." : "Sign In"}
                variant="primary"
                onPress={handleLogin}
                disabled={loading}
                className="mb-4"
            />

            <View className="mb-4 flex-row items-center">
                <View className="h-[1px] flex-1 bg-slate-200" />
                <Text className="mx-4 text-xs font-bold text-slate-400">OR</Text>
                <View className="h-[1px] flex-1 bg-slate-200" />
            </View>

            <CustomButton
                title={googleLoading ? "Connecting Google..." : "Continue with Google"}
                variant="secondary"
                icon={<FontAwesome name="google" size={18} color="#0f172a" />}
                onPress={handleGoogleLogin}
                disabled={googleLoading || loading}
                className="mb-4"
            />

            <CustomButton
                title="Create new account"
                variant="secondary"
                onPress={() => router.push("./signup")}
                className="mb-3"
            />

            <Pressable
                onPress={() => router.push('/(misc)/onboarding-hospital')}
                className="mt-1 items-center py-2"
            >
                <Text className="text-xs font-semibold text-emerald-700">
                    ✨ View Curexa App Onboarding Tour
                </Text>
            </Pressable>
        </>
    );
}
