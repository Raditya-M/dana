import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function WalletScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#2196f3" }}>
      <StatusBar style="light" />

      <SafeAreaView style={{ flex: 1 }}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="shield-checkmark" size={20} color="#fff" />
              <Text style={styles.protection}>DANA{"\n"}PROTECTION</Text>
            </View>

            <Text style={styles.headerTitle}>Wallet</Text>

            <Ionicons name="add" size={20} color="#2196f3" style={{ backgroundColor: "#fff", borderRadius: 12 }} />
          </View>

          {/* SEARCH */}
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color="#999" />
            <Text style={styles.searchText}>
              Looking for something in wallet?
            </Text>
          </View>
        </View>

        {/* BODY */}
        <View style={styles.body}>
          {/* PAYMENT METHOD */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>PAYMENT METHOD</Text>
            <Text style={styles.sectionRight}>1 CARD</Text>
          </View>

          {/* CARD */}
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Ionicons name="card" size={22} color="#2196f3" />
            </View>

            <View style={styles.cardContent}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  Save your bank cards!
                </Text>
                <Text style={styles.cardDesc}>
                  Transaction just become more less{"\n"}hassle.
                </Text>
              </View>

              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addText}>+ ADD</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.openBtn}>
              <Text style={styles.openText}>OPEN</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 48,
  },

  protection: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 6,
    fontWeight: "600",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginRight: 80,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
  },

  searchText: {
    marginLeft: 8,
    color: "#999",
    fontSize: 13,
  },

  body: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    paddingTop: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#888",
  },

  sectionRight: {
    fontSize: 12,
    color: "#888",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },

  cardTop: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e3f2fd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },

  cardDesc: {
    fontSize: 12,
    color: "#777",
  },

  addBtn: {
    borderWidth: 1,
    borderColor: "#2196f3",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },

  addText: {
    color: "#2196f3",
    fontWeight: "600",
    fontSize: 12,
  },

  openBtn: {
    alignSelf: "center",
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  openText: {
    fontSize: 12,
    color: "#555",
    fontWeight: "600",
  },
});
