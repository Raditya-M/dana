import { Ionicons } from "@expo/vector-icons";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DATA = [
  {
    month: "February 2026",
    total: "-Rp200.000",
    data: [
      {
        title: "MyTelkomsel App",
        date: "15 Jan 2026 • 06:50",
        amount: "-Rp200.000",
        icon: "flash",
        color: "#e53935",
      },
    ],
  },
  {
    month: "January 2026",
    total: "-Rp0",
    data: [
      {
        title: "Receive Money",
        date: "16 Jan 2026 • 07:44",
        amount: "Rp100.000",
        icon: "arrow-down",
        color: "#ff9800",
      },
      {
        title: "Receive Money",
        date: "12 Jan 2026 • 14:18",
        amount: "Rp20.000",
        icon: "arrow-down",
        color: "#ff9800",
      },
    ],
  },
  {
    month: "November 2025",
    total: "-Rp0",
    data: [
      {
        title: "Connect to GOOGLE",
        date: "13 Nov 2025 • 14:08",
        amount: "",
        icon: "link",
        color: "#2196f3",
      },
    ],
  },
  {
    month: "September 2025",
    total: "-Rp0",
    data: [
      {
        title: "Receive Money",
        date: "27 Sep 2025 • 08:10",
        amount: "Rp25.000",
        icon: "arrow-down",
        color: "#ff9800",
      },
      {
        title: "Receive Money",
        date: "22 Sep 2025 • 13:55",
        amount: "Rp30.000",
        icon: "arrow-down",
        color: "#ff9800",
      },
      {
        title: "Receive Money",
        date: "14 Sep 2025 • 22:17",
        amount: "Rp75.000",
        icon: "arrow-down",
        color: "#ff9800",
      },
    ],
  },
];

export default function ActivityScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER + SEARCH */}
      <View style={styles.header}>
        {/* TOP BAR */}
        <View style={styles.headerTop}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <ChevronLeft size={24} color="#fff" />
            <Text style={styles.headerTitle}>Activity</Text>
          </View>
          <Ionicons name="download-outline" size={24} color="#fff" />
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <Text style={styles.searchText}>Search send money</Text>
        </View>
      </View>

      {/* LIST */}
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.month}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View>
            <View style={styles.monthHeader}>
              <Text style={styles.monthText}>{item.month}</Text>
              <Text style={styles.monthAmount}>{item.total}</Text>
            </View>

            {item.data.map((tx, i) => (
              <TouchableOpacity key={i} style={styles.row}>
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: tx.color + "22" },
                  ]}
                >
                  <Ionicons name={tx.icon as React.ComponentProps<typeof Ionicons>['name']} size={18} color={tx.color} />
                </View>

                <View style={styles.rowText}>
                  <Text style={styles.title}>{tx.title}</Text>
                  <Text style={styles.date}>{tx.date}</Text>
                </View>

                {tx.amount !== "" && (
                  <Text style={styles.amount}>{tx.amount}</Text>
                )}

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#bbb"
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
  },

  header: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },

  headerTop: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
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
  },

  monthHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#f1f3f5",
  },

  monthText: {
    fontWeight: "600",
    color: "#333",
  },

  monthAmount: {
    color: "#333",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  rowText: {
    flex: 1,
  },

  title: {
    fontWeight: "500",
    color: "#000",
  },

  date: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },

  amount: {
    marginRight: 8,
    fontWeight: "500",
    color: "#000",
  },
});
