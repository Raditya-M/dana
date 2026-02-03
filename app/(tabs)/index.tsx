import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import {
  Eye,
  EyeOff,
  Plus,
  Send,
  Ticket,
  Play,
  SmartphoneCharging,
  CalendarCheck,
  CalendarDays,
  Lightbulb,
  LayoutTemplate,
  DollarSign,
  Mail,
  Volume2,
  PlaneTakeoff,
  OctagonAlert,
  ChevronRight,
} from "lucide-react-native";

const PRIMARY = "#2f97ff";

const notifData = [
  { text: "come on in for the latest updates!" },
  { text: "connect only with trusted connection!" },
  { text: "Give a 💬,💗,🎁 to spread joy" },
];

export default function Home() {
  const [showSaldo, setShowSaldo] = useState(true);

  const saldo = "505.505.505";
  const hiddenSaldo = "•••";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F4F9FF" }}
      showsVerticalScrollIndicator={false}
    >
      {/* ===== ZONA BIRU ===== */}
      <View
        style={{
          backgroundColor: PRIMARY,
          paddingTop: 48,
          paddingBottom: 72, // 🔥 BIAR NYENGGOL KE CARD
          borderBottomLeftRadius: 18,
          borderBottomRightRadius: 18,
        }}
      >
        {/* LOGO + SALDO */}
        <View style={{ marginHorizontal: 16 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Image
              source={require("@/assets/images/dana.png")}
              style={{ width: 90, height: 32 }}
              resizeMode="contain"
            />

            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 24,
                  fontWeight: "800",
                }}
              >
                Rp {showSaldo ? saldo : hiddenSaldo}
              </Text>
              <TouchableOpacity onPress={() => setShowSaldo(!showSaldo)}>
                {showSaldo ? (
                  <Eye size={20} color="#fff" />
                ) : (
                  <EyeOff size={20} color="#fff" />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* QUICK ACTION */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 20,
            marginHorizontal: 16,
          }}
        >
          <ActionItem icon={<Plus size={22} color="#fff" />} label="Top Up" />
          <ActionItem
            icon={<DollarSign size={22} color="#fff" />}
            label="Request"
          />
          <ActionItem icon={<Send size={22} color="#fff" />} label="Send" />
          <ActionItem icon={<Mail size={22} color="#fff" />} label="Inbox" />
        </View>
      </View>

      {/* ===== DANA DEALS (OVERLAP) ===== */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          marginHorizontal: 16,
          marginTop: -44, // 🔥 INI KUNCI OVERLAP
          borderRadius: 22,
          padding: 16,
          elevation: 6,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
        }}
      >
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 9 }}>
          <MiniService icon={<Ticket size={26} color="#FF9F0A" />}>
            DANA{"\n"}Deals
          </MiniService>
          <MiniService icon={<SmartphoneCharging size={26} color="#FF4D4F" />}>
            Pulsa &{"\n"}Data
          </MiniService>
          <MiniService icon={<CalendarCheck size={26} color="#F97316" />}>
            A+{"\n"}Rewards
          </MiniService>
          <MiniService icon={<Play size={26} color="#34A853" />}>
            Google{"\n"}Play Zone
          </MiniService>
          <MiniService icon={<PlaneTakeoff size={26} color="#6366F1" />}>
            Travel
          </MiniService>
          <MiniService icon={<Lightbulb size={26} color="#FACC15" />}>
            Electricity
          </MiniService>
          <MiniService icon={<CalendarDays size={26} color="#6366F1" />}>
            Pay{"\n"}Installment
          </MiniService>
          <MiniService icon={<LayoutTemplate size={26} color="#64748B" />}>
            View{"\n"}All
          </MiniService>
        </View>
      </View>

      {/* ===== FEED ===== */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          marginHorizontal: 16,
          marginTop: 16,
          borderRadius: 18,
          paddingVertical: 6,
          elevation: 3,
        }}
      >
        {notifData.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 14,
              paddingVertical: 10,
            }}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: "#EAF4FF",
                justifyContent: "center",
                alignItems: "center",
                marginRight: 12,
              }}
            >
              <Mail size={18} color={PRIMARY} />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 13,
                  color: "#0F172A",
                  fontWeight: "600",
                }}
                numberOfLines={2}
              >
                <Text style={{ fontWeight: "800" }}>Feed </Text>
                {item.text}
              </Text>
            </View>

            <Volume2 size={18} color="#38BDF8" />
          </TouchableOpacity>
        ))}
      </View>

      {/* ===== BANNER ===== */}
      <Image
        source={require("@/assets/images/bannerdana.png")}
        style={{
          width: "95%",
          height: 120,
          borderRadius: 16,
          marginTop: 16,
          alignSelf: "center",
        }}
        resizeMode="cover"
      />

      {/* ===== INFO PROTECTION ===== */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          margin: 16,
          backgroundColor: PRIMARY,
          padding: 12,
          borderRadius: 12,
        }}
      >
        <OctagonAlert size={24} color="#FFFFFF" />
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: "600",
            flex: 1,
            marginLeft: 8,
          }}
        >
          Get info about DANA Protection
        </Text>
        <ChevronRight size={20} color="#FFFFFF" />
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

/* ===== COMPONENTS ===== */

function ActionItem({ icon, label }: any) {
  return (
    <TouchableOpacity style={{ alignItems: "center", width: "25%" }}>
      <View
        style={{
          padding: 10,
          borderRadius: 12,
          borderWidth: 2,
          borderColor: "rgba(255,255,255,0.4)",
          marginBottom: 6,
        }}
      >
        {icon}
      </View>
      <Text style={{ color: "#fff", fontSize: 12, fontWeight: "600" }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function MiniService({ icon, children }: any) {
  return (
    <TouchableOpacity
      style={{
        width: "23%",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <View
        style={{
          backgroundColor: "#F4F9FF",
          padding: 14,
          borderRadius: 18,
          marginBottom: 6,
        }}
      >
        {icon}
      </View>
      <Text
        style={{
          fontSize: 11,
          fontWeight: "600",
          textAlign: "center",
        }}
      >
        {children}
      </Text>
    </TouchableOpacity>
  );
}
