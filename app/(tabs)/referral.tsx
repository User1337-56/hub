import React from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, SafeAreaView, Share } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";

export default function ReferralScreen() {
  const router = useRouter();
  const referralCode = "XEND-FAVOUR";

  // Function to handle the invite link sharing
  const onShare = async () => {
    try {
      await Share.share({
        message: `Join me on Xend Finance! Use my referral code: ${referralCode}`,
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
        
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* TITLE SECTION */}
        <Text style={styles.headerTitle}>Referral</Text>
        <Text style={styles.headerSubtitle}>
          Share your code and earn rewards with every friend who joins.
        </Text>

        {/* BLUE REWARDS CARD */}
        <View style={styles.rewardsCard}>
          <View style={styles.giftIconContainer}>
            <MaterialCommunityIcons name="gift" size={32} color="#1D4ED8" />
          </View>
          <View style={styles.rewardsTextContainer}>
            <Text style={styles.rewardsTitle}>Rewards</Text>
            <Text style={styles.rewardsSubtitle}>
              Let"s grow together refer your friends and family with your referral code.
            </Text>
          </View>
        </View>

        {/* REFERRAL CODE BOX */}
        <View style={styles.codeBox}>
          <Text style={styles.codeLabel}>Your referral code</Text>
          <Text style={styles.codeText}>{referralCode}</Text>
          <Pressable style={styles.copyButton}>
            <Feather name="copy" size={18} color="#1D4ED8" />
            <Text style={styles.copyButtonText}>Copy code</Text>
          </Pressable>
        </View>

        {/* STATS GRID (Referrals & Points) */}
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Referrals</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>9</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
        </View>

        {/* SHARE BUTTON */}
        <Pressable style={styles.shareInviteButton} onPress={onShare}>
          <Text style={styles.shareInviteText}>Share invite link</Text>
        </Pressable>

        {/* Spacer for bottom bar */}
        <View style={{ height: 120 }} />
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
          <Text style={[styles.navText, { marginTop: 42, color: "white" }]}>Referral</Text>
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
    fontSize: 34, 
    fontWeight: "bold" 
},
  headerSubtitle: { 
    color: "#888", 
    fontSize: 15, 
    marginTop: 10, 
    lineHeight: 22, 
    marginBottom: 25 
},

  // Rewards Card
  rewardsCard: { 
    backgroundColor: "#1D4ED8", 
    borderRadius: 20, 
    padding: 20, 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 25 
},
  giftIconContainer: { 
    backgroundColor: "white", 
    width: 55,
    height: 55, 
    borderRadius: 15, 
    justifyContent: "center", 
    alignItems: "center", 
    marginRight: 15 
},
  rewardsTextContainer: { 
    flex: 1 
},
  rewardsTitle: { 
    color: "white", 
    fontSize: 20,
    fontWeight: "bold" 
},
  rewardsSubtitle: { 
    color: "rgba(255,255,255,0.8)", 
    fontSize: 13, 
    marginTop: 5, 
    lineHeight: 18 
},

  // Code Box
  codeBox: { 
    backgroundColor: "#111", 
    borderRadius: 20, 
    padding: 25, 
    marginBottom: 20 
},
  codeLabel: { 
    color: "#666", 
    fontSize: 13, 
    marginBottom: 10 
},
  codeText: { 
    color: "white", 
    fontSize: 28, 
    fontWeight: "bold", 
    marginBottom: 15, 
    letterSpacing: 1 
},
  copyButton: { 
    flexDirection: "row", 
    alignItems: "center", 
    gap: 8 
},
  copyButtonText: { 
    color: "#1D4ED8", 
    fontWeight: "bold", 
    fontSize: 14 
},

  // Stats Grid
  statsGrid: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 30 
},
  statItem: { 
    width: "48%", 
    backgroundColor: "#111", 
    borderRadius: 20, 
    padding: 30, 
    alignItems: "center" 
},
  statNumber: { 
    color: "white", 
    fontSize: 32, 
    fontWeight: "bold" 
},
  statLabel: {
    color: "#666", 
    fontSize: 14,
    marginTop: 5 
},

  // Big Blue Share Button
  shareInviteButton: { 
    backgroundColor: "#1D4ED8", 
    borderRadius: 30, 
    paddingVertical: 18, 
    alignItems: "center" 
},
  shareInviteText: { 
    color: "white", 
    fontSize: 16, 
    fontWeight: "bold" 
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