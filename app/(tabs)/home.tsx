import React, { useState } from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function Dashboard() {
  const router = useRouter();

  // 1. Create a "state" to track if balance is visible or hidden
  const [isVisible, setIsVisible] = useState(false);

  // Values to display
  const portfolioBalance = "₦ 2,450,120.00";
  const totalSavings = "₦ 890,000.00";
  const hiddenText = "**********";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.avatar} />
            <View>
              <Text style={styles.greeting}>Hi, @Sir. Chibuikem Favour</Text>
              <Text style={styles.subGreeting}>Start saving now</Text>
            </View>
          </View>
          <Pressable style={styles.notifButton}>
            <Ionicons name="chatbubble-outline" size={24} color="black" />
          </Pressable>
        </View>

        {/* BLUE PORTFOLIO CARD */}
        <View style={styles.card}>
          <View style={styles.blueSection}>
            <View style={styles.cardRow}>
              {/* 2. Wrap the Eye Icon in a Pressable to toggle state */}
              <Pressable 
                style={styles.balanceHeader} 
                onPress={() => setIsVisible(!isVisible)}
              >
                <Text style={styles.cardTitle}>PORTFOLIO BALANCE </Text>
                <Ionicons 
                  name={isVisible ? "eye-outline" : "eye-off-outline"} 
                  size={16} 
                  color="white" 
                />
              </Pressable>
              
              <Pressable onPress={() => router.push("/transactions")}>
                <Text style={styles.historyLink}>Transaction History {">"}</Text>
              </Pressable>
            </View>
            
            
            <Text style={styles.balanceText}>
              {isVisible ? portfolioBalance : hiddenText}
            </Text>
          </View>
          
          <View style={styles.whiteSection}>
             <View style={styles.savingsRow}>
                <View style={styles.savingsIcon}>
                   <MaterialCommunityIcons name="leaf" size={24} color="#1D4ED8" />
                </View>
                <View>
                  <Text style={styles.savingsLabel}>Total Savings</Text>
                  <Text style={styles.savingsAmount}>
                    {isVisible ? totalSavings : hiddenText}
                  </Text>
                </View>
                <Pressable style={styles.plansButton} onPress={() => router.push("/plans")}>
                  <Text style={styles.plansText}>Plans {">"}</Text>
                </Pressable>
             </View>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.grid}>
          <Pressable style={styles.actionItem} onPress={() => router.push("/transfer")}>
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name="bank" size={28} color="#1D4ED8" />
              <View style={styles.newBadge}><Text style={styles.badgeText}>NEW</Text></View>
            </View>
            <Text style={styles.actionLabel}>To Bank</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/withdraw")}>
            <View style={styles.iconBox}><MaterialCommunityIcons name="arrow-down-circle" size={28} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Withdraw</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/save")}>
            <View style={styles.iconBox}><MaterialCommunityIcons name="piggy-bank" size={28} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Save</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/invest")}>
            <View style={styles.iconBox}><MaterialCommunityIcons name="hand-coin" size={28} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Invest</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/high-yield")}>
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name="chart-line" size={28} color="#1D4ED8" />
              <View style={styles.hotBadge}><Text>🔥</Text></View>
            </View>
            <Text style={styles.actionLabel}>High Yield</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/swap")}>
            <View style={styles.iconBox}><MaterialCommunityIcons name="swap-vertical" size={28} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Swap</Text>
          </Pressable>
        </View>

        {/* TO DO SECTION */}
        <Text style={styles.sectionTitle}>TO DO</Text>
        <Pressable style={styles.todoItem}>
          <View style={styles.checkbox} />
          <Text style={styles.todoText}>Update your profile.</Text>
        </Pressable>
        <Pressable style={styles.todoItem}>
          <View style={styles.checkbox} />
          <Text style={styles.todoText}>Verify your Phone Number</Text>
        </Pressable>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* BOTTOM TASK BAR */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.navItem} onPress={() => router.push("/home")}>
          <Ionicons name="home" size={24} color="white" />
          <Text style={[styles.navText, { color: "white" }]}>Home</Text>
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
          <MaterialCommunityIcons name="piggy-bank-outline" size={24} color="#888" />
          <Text style={styles.navText}>Plans</Text>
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
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    marginBottom: 20 
  },
  userInfo: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  avatar: { 
    width: 45, 
    height: 45, 
    borderRadius: 25, 
    backgroundColor: "#333", 
    marginRight: 12 
  },
  greeting: { 
    color: "#FFF", 
    fontSize: 16, 
    fontWeight: "bold" 
  },
  subGreeting: { 
    color: "#888", 
    fontSize: 13 
  },
  notifButton: { 
    backgroundColor: "#FFF",
     padding: 8, 
     borderRadius: 20 
    },

  // Card Styles
  card: { 
    borderRadius: 20, 
    overflow: "hidden",
    marginBottom: 25 
  },
  blueSection: { 
    backgroundColor: "#1D4ED8", 
    padding: 20 
  },
  cardRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
  },
  balanceHeader: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  cardTitle: { 
    color: "#FFF", 
    fontSize: 11, 
    fontWeight: "600", 
    opacity: 0.8 
  },
  historyLink: { 
    color: "#FFF", 
    fontSize: 11 
  },
  balanceText: { 
    color: "#FFF", 
    fontSize: 26, 
    fontWeight: "bold", 
    marginTop: 10 
  },
  whiteSection: {
     backgroundColor: "#EBF0FF", 
     padding: 15 
    },
  savingsRow: { 
    flexDirection: "row", 
    alignItems: "center"
  },
  savingsIcon: { 
    backgroundColor: "#FFF", 
    padding: 8, 
    borderRadius: 10, 
    marginRight: 12 
  },
  savingsLabel: { 
    color: "#1D4ED8", 
    fontSize: 13 
  },
  savingsAmount: { 
    color: "#1D4ED8", 
    fontSize: 15, 
    fontWeight: "bold" 
  },
  plansButton: { 
    marginLeft: "auto", 
    backgroundColor: "#FFF", 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 15, 
    borderWidth: 1, 
    borderColor: "#1D4ED8" 
  },
  plansText: { 
    
    color: "#1D4ED8", 
    fontSize: 12, 
    fontWeight: "bold" 
  },

  // Quick Actions
  sectionTitle: { 
    color: "#888", 
    fontSize: 12, 
    fontWeight: "bold", 
    marginBottom: 15 
  },
  grid: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    justifyContent: "space-between" 
  },
  actionItem: { 
    width: "30%", 
    alignItems: "center", 
    marginBottom: 20 
  },

  iconBox: { 
    backgroundColor: "#FFF", 
    width: 65, height: 65, 
    borderRadius: 18, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  actionLabel: { 
    color: "#AAA", 
    fontSize: 11, 
    marginTop: 8 
  },
  newBadge: { 
    position: "absolute", 
    top: -5, right: -5, 
    backgroundColor: "#FF4D4D", 
    paddingHorizontal: 5, 
    borderRadius: 5 
  },
  hotBadge: { 
    position: "absolute", 
    top: -5, 
    right: -5 
  },
  badgeText: { 
    color: "#FFF", 
    fontSize: 8, 
    fontWeight: "bold" 
  },

  // To Do
  todoItem: { 
    backgroundColor: "#111", 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 18, 
    borderRadius: 12, 
    marginBottom: 10 
  },
  checkbox: { 
    width: 22, 
    height: 22, 
    borderRadius: 6,
    borderWidth: 2, 
    borderColor: "#1D4ED8", 
    marginRight: 15 
  },
  todoText: { 
    color: "#FFF", 
    fontSize: 14 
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
    color: "#f1efef", 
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