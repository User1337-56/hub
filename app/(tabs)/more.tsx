import React, { useState } from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, SafeAreaView, Switch } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons, Feather, SimpleLineIcons } from "@expo/vector-icons";

  export default function AccountScreen() {
    const router = useRouter();

    // State for the Biometrics toggle switch
    const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(false);

    return (
      <SafeAreaView style={styles.container}>
        
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* HEADER SECTION */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Account</Text>
            <Pressable>
              <Ionicons name="ellipsis-vertical" size={24} color="white" />
            </Pressable>
          </View>

          {/* USER PROFILE INFO */}
          <View style={styles.profileSection}>
            <View style={styles.avatarCircle}>
              <Ionicons name="person" size={40} color="#888" />
            </View>
            <Text style={styles.username}>@Chibuikem_Favour</Text>
            <Pressable style={styles.copyIcon}>
              <Feather name="copy" size={20} color="#888" />
            </Pressable>
          </View>

          {/* REFERRAL PROMO CARD */}
          <Pressable style={styles.referralCard} onPress={() => router.push("/referral")}>
            <View style={styles.referralContent}>
              <Text style={styles.referralTitle}>Referral</Text>
              <Text style={styles.referralSubtitle}>Refer friends and earn points</Text>
            </View>
            <View style={styles.referralRight}>
              <MaterialCommunityIcons name="medal-outline" size={24} color="#FBBF24" />
              <Ionicons name="chevron-forward" size={20} color="white" />
            </View>
          </Pressable>

          {/* MENU LIST */}
          <View style={styles.menuContainer}>
            
            {/* Account Settings */}
            <Pressable style={styles.menuItem} onPress={() => router.push("/settings")}>
              <View style={styles.menuIconBox}>
                <Ionicons name="person-add-outline" size={22} color="#888" />
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>Account Settings</Text>
                <Text style={styles.menuSubtitle}>Edit your profile and next of kin</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#444" />
            </Pressable>

            {/* Verify Phone */}
            <Pressable style={styles.menuItem} onPress={() => router.push("/verify")}>
              <View style={styles.menuIconBox}>
                <ShieldIcon />
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>Verify Phone Number</Text>
                <Text style={styles.menuSubtitle}>Enable OTP notifications</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#444" />
            </Pressable>

            {/* KYC Verification */}
            <Pressable style={styles.menuItem} onPress={() => router.push("/kyc")}>
              <View style={styles.menuIconBox}>
                <Ionicons name="card-outline" size={22} color="#1D4ED8" />
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>KYC Verification</Text>
                <Text style={styles.menuSubtitle}>Complete your KYC</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#444" />
            </Pressable>

            {/* Support */}
            <Pressable style={styles.menuItem} onPress={() => router.push("/support")}>
              <View style={styles.menuIconBox}>
                <Ionicons name="chatbubble-ellipses-outline" size={22} color="#888" />
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>Support</Text>
                <Text style={styles.menuSubtitle}>Chat with our support agents</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#444" />
            </Pressable>

            {/* Biometrics Toggle */}
            <View style={styles.menuItem}>
              <View style={styles.menuIconBox}>
                <Ionicons name="finger-print-outline" size={22} color="#888" />
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>Biometrics</Text>
                <Text style={styles.menuSubtitle}>Enable Secure Login</Text>
              </View>
              <Switch
                trackColor={{ false: "#3e3e3e", true: "#FFF" }}
                thumbColor={isBiometricsEnabled ? "#000" : "#f4f3f4"}
                onValueChange={() => setIsBiometricsEnabled(!isBiometricsEnabled)}
                value={isBiometricsEnabled}
              />
            </View>

            {/* Security */}
            <Pressable style={styles.menuItem} onPress={() => router.push("/security")}>
              <View style={styles.menuIconBox}>
                <Feather name="shield" size={22} color="#888" />
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>Security</Text>
                <Text style={styles.menuSubtitle}>Add an extra layer of security</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#444" />
            </Pressable>

          </View>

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
            <Text style={[styles.navText, { marginTop: 42 }]}>Referral</Text>
          </View>

          <Pressable style={styles.navItem} onPress={() => router.push("/plans")}>
            <MaterialCommunityIcons name="piggy-bank-outline" size={24} color="#888" />
            <Text style={styles.navText}>Plans</Text>
          </Pressable>

          <Pressable style={styles.navItem} onPress={() => router.push("/more")}>
            <Ionicons name="person" size={24} color="#FFF" />
            <Text style={[styles.navText, { color: "#FFF" }]}>More</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Simple helper icon for the Verify Phone section
  const ShieldIcon = () => (
    <View style={{ borderStyle: "solid", borderWidth: 1.5, borderColor: "#888", borderRadius: 6, padding: 2 }}>
      <Ionicons name="checkmark-shield-outline" size={16} color="#888" />
    </View>
  );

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
    headerTitle: { 
      color: "white", 
      fontSize: 34, 
      fontWeight: "bold" 
    },
    
    profileSection: { 
      flexDirection: "row", 
      alignItems: "center",
      marginBottom: 30 
    },
    avatarCircle: { 
      width: 60, 
      height: 60, 
      borderRadius: 30, 
      backgroundColor: "#1A1A1A", 
      justifyContent: "center", 
      alignItems: "center", 
      marginRight: 15, 
      borderBasis: 1, 
      borderColor: "#333", 
      borderWidth: 1 
    },
    username: { 
      color: "white", 
      fontSize: 20, 
      fontWeight: "bold" 
    },
    copyIcon: { 
      marginLeft: 10 
    },

    referralCard: { 
      backgroundColor: "#1D4ED8",
      borderRadius: 20, 
      padding: 20, 
      flexDirection: "row", 
      justifyContent: "space-between", 
      alignItems: "center", 
      marginBottom: 30 
    },
    referralTitle: { 
      color: "white", 
      fontSize: 18, 
      fontWeight: "bold" 
    },
    referralSubtitle: { 
      color: "#ffffffcc", 
      fontSize: 13, 
      marginTop: 4 
    },
    referralRight: { 
      flexDirection: "row", 
      alignItems: "center",
      gap: 15 
    },

    menuContainer: { 
      backgroundColor: "#0D0D0D", 
      borderRadius: 20, 
      paddingHorizontal: 15 
    },
    menuItem: { 
      flexDirection: "row", 
      alignItems: "center", 
      paddingVertical: 20, 
      borderBottomWidth: 0.5, 
      borderBottomColor: "#222" 
    },
    menuIconBox: { 
      width: 40, 
      height: 40, 
      borderRadius: 10, 
      backgroundColor: "#1A1A1A", 
      justifyContent: "center", 
      alignItems: "center", 
      marginRight: 15 
    },
    menuTextContent: { 
      flex: 1 
    },
    menuTitle: { 
      color: "white", 
      fontSize: 16, 
      fontWeight: "600" 
    },
    menuSubtitle: { 
      color: "#666", 
      fontSize: 12, 
      marginTop: 4 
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
    },
  });