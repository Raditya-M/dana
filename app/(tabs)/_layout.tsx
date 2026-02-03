import { Tabs } from "expo-router";
import React from "react";
import { View, TouchableOpacity, Image, StyleSheet, Text } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

import {
  CircleUserRound,
  ScrollText,
  Wallet,
  QrCode,
} from "lucide-react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarInactiveTintColor: "#999",
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("@/assets/images/danalogokecil.png")}
              style={{
                width: 28,
                height: 28,
                opacity: focused ? 1 : 0.4,
              }}
            />
          ),
        }}
      />

      {/* ACTIVITY */}
      <Tabs.Screen
        name="activity"
        options={{
          title: "Activity",
          tabBarIcon: ({ color }) => (
            <ScrollText size={26} color={color} />
          ),
        }}
      />

      {/* 🔥 PAY BUTTON TENGAH - PERBAIKAN */}
      <Tabs.Screen
        name="pay"
        options={{
          title: "",
          tabBarIcon: () => (
            <View style={styles.payWrapper}>
              <QrCode size={28} color="#fff" />
              <Text style={{ color: "#fff", fontSize: 12 }}>PAY</Text>
            </View>
          ),
          tabBarButton: (props) => {
            // Gabungkan HapticTab dengan custom styling
            const { onPress, children, ...otherProps } = props;
            return (
              <View style={styles.payButtonContainer}>
                <TouchableOpacity
                  style={styles.payButton}
                  onPress={onPress}
                  activeOpacity={0.7}
                >
                  {children}
                </TouchableOpacity>
              </View>
            );
          },
        }}
      />

      {/* WALLET */}
      <Tabs.Screen
        name="wallet"
        options={{
          title: "Wallet",
          tabBarIcon: ({ color }) => (
            <Wallet size={26} color={color} />
          ),
        }}
      />

      {/* ME */}
      <Tabs.Screen
        name="me"
        options={{
          title: "Me",
          tabBarIcon: ({ color }) => (
            <CircleUserRound size={26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    backgroundColor: "#fff",
    borderTopWidth: 0,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  payButtonContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  payButton: {
    top: -5,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 8,
  },

  payWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#1e90ff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#1e90ff",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});