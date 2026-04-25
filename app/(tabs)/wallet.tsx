import React, { useState } from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function WalletScreen() {
  const router = useRouter();

  // 1. State to track visibility (starts hidden like the picture)
  const [isBalanceVisible, setIsBalanceVisible] = useState(false);

  const portfolioValue = "$ 12,480.22";
  const hiddenText = "**********";

  return (
    <SafeAreaView style={styles.container}>
        
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <Text style={styles.headerTitle}>Wallets</Text>

        {/* BLUE ASSET CARD */}
        <View style={styles.assetCard}>
          <View style={styles.assetHeader}>
            <Text style={styles.assetSubtitle}>My Asset Portfolio</Text>
            
            {/* 2. Toggle button for the eye icon */}
            <Pressable onPress={() => setIsBalanceVisible(!isBalanceVisible)}>
              <Ionicons 
                name={isBalanceVisible ? "eye-outline" : "eye-off-outline"} 
                size={22} 
                color="white" 
              />
            </Pressable>
          </View>

          {/* 3. Conditional text display */}
          <Text style={styles.balanceText}>
            {isBalanceVisible ? portfolioValue : hiddenText}
          </Text>
        </View>

        {/* QUICK ACTION ROW */}
        <View style={styles.actionRow}>
          <Pressable style={styles.actionItem} onPress={() => router.push("/add-fund")}>
            <View style={styles.iconBox}><Ionicons name="add" size={28} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Add Fund</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/withdraw")}>
            <View style={styles.iconBox}><Ionicons name="arrow-down-outline" size={24} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Withdraw</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/swap")}>
            <View style={styles.iconBox}><Ionicons name="swap-vertical" size={24} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Swap</Text>
          </Pressable>

          <Pressable style={styles.actionItem} onPress={() => router.push("/statement")}>
            <View style={styles.iconBox}><Ionicons name="document-text-outline" size={24} color="#1D4ED8" /></View>
            <Text style={styles.actionLabel}>Statement</Text>
          </Pressable>
        </View>

        {/* TAB SELECTOR */}
        <View style={styles.tabContainer}>
          <Pressable style={[styles.tabButton, styles.activeTab]}>
            <Text style={styles.activeTabText}>Stablecoins</Text>
          </Pressable>
          <Pressable style={styles.tabButton}>
            <Text style={styles.inactiveTabText}>Utility</Text>
          </Pressable>
          <Pressable style={styles.tabButton}>
            <Text style={styles.inactiveTabText}>Memes 🔥</Text>
          </Pressable>
        </View>

        {/* ASSET LIST */}
        <View style={styles.assetList}>
          <Pressable style={styles.assetItem}>
            <View style={[styles.coinIcon, { backgroundColor: "#7C3AED" }]}><Text style={styles.coinLetter}>N</Text></View>
            <View style={styles.coinInfo}>
              <Text style={styles.coinName}>CNGN</Text>
              <Text style={styles.coinFullName}>Compliant Naira</Text>
            </View>
            <View style={styles.coinValue}>
              <Text style={styles.coinAmount}>1,200.00</Text>
              <Text style={styles.coinUsd}>≈ $1,200</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#444" />
          </Pressable>

          <Pressable style={styles.assetItem}>
            <View style={[styles.coinIcon, { backgroundColor: "#10B981" }]}><Text style={styles.coinLetter}>T</Text></View>
            <View style={styles.coinInfo}>
              <Text style={styles.coinName}>USDT</Text>
              <Text style={styles.coinFullName}>Tether USD</Text>
            </View>
            <View style={styles.coinValue}>
              <Text style={styles.coinAmount}>1,200.00</Text>
              <Text style={styles.coinUsd}>≈ $1,200</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#444" />
          </Pressable>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* BOTTOM TASK BAR */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.navItem} onPress={() => router.push("/home")}>
          <Ionicons name="home-outline" size={24} color="#888" />
          <Text style={styles.navText}>Home</Text>
        </Pressable>

        <Pressable style={styles.navItem} onPress={() => router.push("/wallet")}>
          <Ionicons name="card" size={24} color="#FFF" />
          <Text style={[styles.navText, { color: "#FFF" }]}>Wallet</Text>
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
  headerTitle: { 
    color: "white", 
    fontSize: 30, 
    fontWeight: "bold",
     marginVertical: 15 
},
  
  assetCard: { 
    backgroundColor: "#1D4ED8", 
    borderRadius: 20,
    padding: 22, 
    marginBottom: 25 
},
  assetHeader: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
},
  assetSubtitle: { 
    color: "#ffffffcc", 
    fontSize: 14 
},
  balanceText: { 
    color: "white", 
    fontSize: 32, 
    fontWeight: "bold", 
    marginTop: 12 
},

  actionRow: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 25 
},
  actionItem: { 
    alignItems: "center", 
    width: "23%" 
},
  iconBox: { 
    backgroundColor: "#F0F4FF",
    width: 58, 
    height: 58, 
    borderRadius: 15, 
    justifyContent: "center", 
    alignItems: "center", 
    marginBottom: 8 
},
  actionLabel: { 
    color: "white", 
    fontSize: 11 
},

  tabContainer: { 
    flexDirection: "row", 
    backgroundColor: "#111", 
    borderRadius: 25, 
    padding: 5, 
    marginBottom: 20 
},
  tabButton: { 
    flex: 1, 
    paddingVertical: 12, 
    alignItems: "center", 
    borderRadius: 20 
},
  activeTab: { 
    backgroundColor: "#1D4ED8" 
},
  activeTabText: { 
    color: "white", 
    fontWeight: "bold", 
    fontSize: 13 
},
  inactiveTabText: { 
    color: "#888", 
    fontSize: 13 
},

  assetList: { 
    marginTop: 10 
},
  assetItem: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingVertical: 15, 
    borderBottomWidth: 0.5, 
    borderBottomColor: "#222" 
},
  coinIcon: { 
    width: 42, 
    height: 42, 
    borderRadius: 21, 
    justifyContent: "center", 
    alignItems: "center", 
    marginRight: 12 
},
  coinLetter: { 
    color: "white", 
    fontWeight: "bold", 
    fontSize: 16 
},
  coinInfo: { 
    flex: 1 
},
  coinName: { 
    color: "white", 
    fontSize: 15, 
    fontWeight: "bold" 
},
  coinFullName: { 
    color: "#666", 
    fontSize: 12 
},
  coinValue: { 
    alignItems: "flex-end",
     marginRight: 10
     },
  coinAmount: { 
    color: "white", 
    fontSize: 15, 
    fontWeight: "bold"
},
  coinUsd: { 
    color: "#666", 
    fontSize: 11 
},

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