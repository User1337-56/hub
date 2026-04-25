import React from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";

export default function PlansScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
        
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* TITLE */}
        <Text style={styles.headerTitle}>Plans</Text>

        {/* TOP USD CARD */}
        <View style={styles.topCard}>
          <Text style={styles.topCardSubtitle}>SAVINGS PLAN</Text>
          <Text style={styles.topCardBalance}>USD 0.00</Text>
        </View>

        {/* MIDDLE ACTIONS (Side by Side) */}
        <View style={styles.actionRow}>
          {/* Create Plan */}
          <Pressable style={styles.createPlanBox} onPress={() => router.push("/create-plan")}>
            <View style={styles.iconCircleOrange}>
              <MaterialCommunityIcons name="piggy-bank" size={24} color="#D97706" />
            </View>
            <Text style={styles.actionTitleOrange}>Create Plan</Text>
            <Text style={styles.actionSubtext}>Create a new fixed savings plan</Text>
          </Pressable>

          {/* Interest Calculator */}
          <Pressable style={styles.calcBox} onPress={() => router.push("/calculator")}>
            <View style={styles.iconCircleBlue}>
              <MaterialCommunityIcons name="calculator-variant" size={24} color="#2563EB" />
            </View>
            <Text style={styles.actionTitleWhite}>Interest Calculator</Text>
            <Text style={styles.actionSubtext}>Calculate the interest on your savings</Text>
          </Pressable>
        </View>

        {/* ALL SAVINGS PLANS SECTION */}
        <Text style={styles.sectionTitle}>ALL SAVINGS PLANS</Text>
        
        <View style={styles.savingsGrid}>
          {/* Flexible Savings */}
          <View style={styles.savingsCard}>
            <Text style={styles.savingsType}>FLEXIBLE SAVINGS</Text>
            <Text style={styles.savingsAmount}>$0.00</Text>
            <Pressable style={styles.addFundsBtn} onPress={() => router.push("/add-funds")}>
              <Ionicons name="add-circle" size={20} color="#2563EB" />
              <Text style={styles.addFundsText}>ADD FUNDS</Text>
            </Pressable>
          </View>

          {/* Fixed Savings */}
          <View style={styles.savingsCard}>
            <Text style={styles.savingsType}>FIXED SAVINGS</Text>
            <Text style={styles.savingsAmount}>$0.00</Text>
            <Pressable style={styles.viewPlansBtn} onPress={() => router.push("/view-plans")}>
              <Ionicons name="list" size={20} color="#2563EB" />
              <Text style={styles.addFundsText}>VIEW ALL PLANS</Text>
            </Pressable>
          </View>
        </View>

        {/* FOOTER RATE INFO */}
        <View style={styles.footerInfo}>
          <Text style={styles.footerTitle}>TODAY"S RATE</Text>
          <Text style={styles.footerSubtext}>This rate is updated daily (Apr 13, 2026 02:43 AM)</Text>
        </View>

        {/* Spacer for bottom bar */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* --- BOTTOM TASK BAR --- */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.navItem} onPress={() => router.push("/home")}>
          <Ionicons name="home-outline" size={24} color="#888" />
          <Text style={styles.navText}>Home</Text>
        </Pressable>

        <Pressable style={styles.navItem} onPress={() => router.push("/wallet")}>
          <Ionicons name="card-outline" size={24} color="#888" />
          <Text style={styles.navText}>Wallet</Text>
        </Pressable>

        <View style={styles.referralContainer}>
          <Pressable style={styles.referralButton} onPress={() => router.push("/referral")}>
            <Ionicons name="people" size={28} color="white" />
          </Pressable>
          <Text style={[styles.navText, { marginTop: 42 }]}>Referral</Text>
        </View>

        <Pressable style={styles.navItem} onPress={() => router.push("/plans")}>
          <MaterialCommunityIcons name="piggy-bank" size={24} color="#FFF" />
          <Text style={[styles.navText, { color: "#FFF" }]}>Plans</Text>
        </Pressable>

        <Pressable style={styles.navItem} onPress={() => router.push("/more")}>
          <Ionicons name="person-outline" size={24} color="#888" />
          <Text style={styles.navText}>More</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#000"
},
  scrollContent: { 
    padding: 20 
},
  headerTitle: { 
    color: "white", 
    fontSize: 34, 
    fontWeight: "bold", 
    marginBottom: 20 
},

  // Top Blue Card
  topCard: {
    backgroundColor: "#1D4ED8", 
    borderRadius: 20, 
    padding: 25, 
    marginBottom: 20 
},
  topCardSubtitle: { 
    color: "white", 
    fontSize: 12, 
    fontWeight: "600", 
    opacity: 0.9 
},
  topCardBalance: { 
    color: "white", 
    fontSize: 32, 
    fontWeight: "bold", 
    marginTop: 10 
},

  // Middle Action Boxes
  actionRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 30 
},
  createPlanBox: { 
    width: "48%", 
    backgroundColor: "#111", 
    borderRadius: 20,
    padding: 20, 
    borderWidth: 1, 
    borderColor: "#D97706" 
},
  calcBox: {
    width: "48%", 
    backgroundColor: "#111", 
    borderRadius: 20, 
    padding: 20, 
    borderWidth: 1, 
    borderColor: "#1D4ED8" 
},
  iconCircleOrange: { 
    backgroundColor: "#FEF3C7", 
    width: 40, 
    height: 40, 
    borderRadius: 10, 
    justifyContent: "center", 
    alignItems: "center", 
    marginBottom: 15 
},
  iconCircleBlue: { 
    backgroundColor: "#1E3A8A", 
    width: 40, 
    height: 40, 
    borderRadius: 10, 
    justifyContent: "center", 
    alignItems: "center", 
    marginBottom: 15 
},
  actionTitleOrange: { 
    color: "#D97706", 
    fontSize: 16, 
    fontWeight: "bold", 
    marginBottom: 5 
},
  actionTitleWhite: { 
    color: "white", 
    fontSize: 16, 
    fontWeight: "bold", 
    marginBottom: 5 
},
  actionSubtext: { 
    color: "#666", 
    fontSize: 12, 
    lineHeight: 18 
},

  // Savings Grid
  sectionTitle: { 
    color: "#888", 
    fontSize: 12, 
    fontWeight: "bold", 
    marginBottom: 15 
},
  savingsGrid: { 
    flexDirection: "row", 
    justifyContent: "space-between" 
},
  savingsCard: { 
    width: "48%",
    backgroundColor: "#111", 
    borderRadius: 20,
    padding: 20 
},
  savingsType: { 
    color: "#888", 
    fontSize: 10, 
    fontWeight: "bold" 
},
  savingsAmount: { 
    color: "white", 
    fontSize: 24, 
    fontWeight: "bold", 
    marginVertical: 15 
},
  addFundsBtn: { 
    flexDirection: "row", 
    alignItems: "center", 
    gap: 8 
},
  viewPlansBtn: { 
    flexDirection: "row", 
    alignItems: "center", 
    gap: 8 
},
  addFundsText: { 
    color: "white", 
    fontSize: 10, 
    fontWeight: "bold" 
},

  // Footer
  footerInfo: { 
    marginTop: 30 
},
  footerTitle: { 
    color: "#888", 
    fontSize: 12, 
    fontWeight: "bold" 
},
  footerSubtext: { 
    color: "#666", 
    fontSize: 12, 
    marginTop: 10 
},

  // Bottom Bar
  bottomBar: { 
    position: "absolute", 
    bottom: 0, 
    flexDirection: "row", 
    width: "100%", 
    height: 90, 
    backgroundColor: "#0D0D0D", 
    justifyContent: "space-around", 
    alignItems: "center", 
    paddingBottom: 20, 
    borderTopWidth: 0.5, 
    borderTopColor: "#222"
},
  navItem: { 
    alignItems: "center" 
},
  navText: { 
    color: "#888", 
    fontSize: 10, 
    marginTop: 4 
},
  referralContainer: { 
    alignItems: "center",
    top: -15 
},
  referralButton: { 
    position: "absolute", 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    backgroundColor: "#1D4ED8", 
    borderWidth: 3, 
    borderColor: "#D97706", 
    justifyContent: "center", 
    alignItems: "center" 
}
});