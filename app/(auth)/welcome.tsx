import React from "react";
import { StyleSheet, Text, View, Image, Pressable, SafeAreaView, ScrollView, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* ScrollView ensures no content is cut off on smaller screens */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* TOP CHAT ICON */}
        <View style={styles.header}>
          <Pressable style={styles.chatCircle}>
            <Ionicons name="chatbubble-outline" size={24} color="black" />
          </Pressable>
        </View>

        <View style={styles.centerContent}>
          {/* CRYPTO LOGO IMAGE */}
          <View style={styles.logoContainer}>
            <Image 
              source={require("../../assets/images/Xend-finance2.png")} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* TEXT CONTENT */}
          <Text style={styles.mainTitle}>Welcome to the{"\n"}Future of finance</Text>
          <Text style={styles.subTitle}>
            To get started create an account, if you already have an account we will log you in
          </Text>

          {/* BUTTON STACK */}
          <View style={styles.buttonStack}>
            <Pressable style={styles.emailButton} onPress={() => router.push("/email")}>
              <Ionicons name="mail-outline" size={20} color="white" style={styles.buttonIcon} />
              <Text style={styles.buttonText}>Continue with Email</Text>
            </Pressable>

            <Pressable style={styles.outlineButton}>
              <Ionicons name="logo-google" size={20} color="#4285F4" style={styles.buttonIcon} />
              <Text style={styles.buttonText}>Continue with Google</Text>
            </Pressable>

            <Pressable style={styles.outlineButton}>
              <Ionicons name="logo-apple" size={20} color="white" style={styles.buttonIcon} />
              <Text style={styles.buttonText}>Continue with Apple</Text>
            </Pressable>
          </View>

          {/* FOOTER BADGES */}
          <View style={styles.footer}>
            <View style={styles.insuredRow}>
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text style={styles.insuredText}>Deposits insured by | </Text>
              <View style={styles.tidalBadge}>
                <Text style={styles.tidalText}>~~~ tidal</Text>
              </View>
            </View>

            <Text style={styles.backedByText}>Backed By:</Text>
            <View style={styles.partnerRow}>
              <Text style={styles.partnerText}>Google <Text style={styles.forStartups}>FOR STARTUPS</Text></Text>
              <View style={styles.binanceRow}>
                 <MaterialCommunityIcons name="rhombus" size={10} color="#ccc" />
                 <Text style={styles.partnerText}> BINANCE</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  scrollContent: {
    flexGrow: 1, // Allows content to center even when it"s shorter than the screen
    paddingBottom: 40,
  },
  header: {
    alignItems: "flex-end",
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  chatCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },
  centerContent: {
    alignItems: "center",
    paddingHorizontal: 30,
    marginTop: 20,
  },
  logoContainer: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 8,
    borderColor: "#1D4ED8", 
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    overflow: "hidden",

    
  },
  logoImage: {
    width: "100%",
    height: "100%",
  },
  mainTitle: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 40,
  },
  subTitle: {
    color: "#AAA",
    fontSize: 15,
    textAlign: "center",
    marginTop: 20,
    lineHeight: 22,
  },
  buttonStack: {
    width: "100%",
    marginTop: 40,
    gap: 15,
  },
  emailButton: {
    backgroundColor: "#1D4ED8",
    flexDirection: "row",
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  outlineButton: {
    flexDirection: "row",
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#1D4ED8",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonIcon: {
    marginRight: 12,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    marginTop: 50,
    alignItems: "center",
  },
  insuredRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  insuredText: {
    color: "#FFF",
    fontSize: 12,
    marginLeft: 5,
  },
  tidalBadge: {
    backgroundColor: "#1E3A8A",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tidalText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  backedByText: {
    color: "#555",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 8,
  },
  partnerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  partnerText: {
    color: "#555",
    fontSize: 12,
    fontWeight: "bold",
  },
  forStartups: {
    fontSize: 10,
    fontWeight: "normal",
  },
  binanceRow: {
    flexDirection: "row",
    alignItems: "center",
  }
});