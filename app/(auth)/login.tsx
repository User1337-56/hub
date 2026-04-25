import React, { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  Pressable, 
  SafeAreaView, 
  ScrollView, 
  StatusBar,
  TextInput
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function PasswordLoginScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Navigate to Home Page
  const handleLogin = () => {
    router.push("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER AREA - TEXT ONLY */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            {/* Styled bars to represent the brand without using an image file */}
            <View style={styles.barContainer}>
              <View style={[styles.bar, { height: 10, backgroundColor: "#F59E0B" }]} />
              <View style={[styles.bar, { height: 18, backgroundColor: "#2563EB" }]} />
              <View style={[styles.bar, { height: 14, backgroundColor: "#8B5CF6" }]} />
            </View>
            <Text style={styles.headerBrandText}>XEND Finance</Text>
          </View>
          
          <Pressable style={styles.chatCircle}>
            <Ionicons name="chatbubble-outline" size={22} color="black" />
          </Pressable>
        </View>

        {/* USER PROFILE SECTION */}
        <View style={styles.userBadge}>
          <View style={styles.avatarCircle}>
             <Ionicons name="person" size={22} color="#888" />
          </View>
          <Text style={styles.userNameText}>Welcome, Chibuikem Favour</Text>
        </View>

        {/* FORM SECTION */}
        <View style={styles.mainContent}>
          <Text style={styles.titleText}>Enter your password</Text>
          
          <Text style={styles.label}>Your Password</Text>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={20} color="#555" style={styles.iconGap} />
            <TextInput
              style={styles.textInput}
              placeholder="••••••••"
              placeholderTextColor="#333"
              secureTextEntry={!isPasswordVisible}
              value={password}
              onChangeText={setPassword}
            />
            <Pressable onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Ionicons 
                name={isPasswordVisible ? "eye-outline" : "eye-off-outline"} 
                size={20} 
                color="#555" 
              />
            </Pressable>
          </View>

          <Pressable style={styles.forgotAnchor}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>

          {/* BIOMETRICS */}
          <View style={styles.bioContainer}>
             <View style={styles.bioCircle}>
                <Ionicons name="scan-outline" size={34} color="#F59E0B" />
             </View>
          </View>

          {/* ACTION BUTTON */}
          <Pressable style={styles.primaryButton} onPress={handleLogin}>
            <Text style={styles.buttonLabel}>Login</Text>
          </Pressable>

          <View style={styles.switchBox}>
            <Text style={styles.lightText}>Not you? </Text>
            <Pressable>
              <Text style={styles.orangeLink}>Switch account</Text>
            </Pressable>
          </View>

          {/* COMPLIANCE FOOTER */}
          <View style={styles.footerStack}>
            <View style={styles.statusRow}>
              <Ionicons name="checkmark-circle" size={14} color="#10B981" />
              <Text style={styles.footerSmallText}> Deposits insured by | </Text>
              <View style={styles.brandBadge}>
                <Text style={styles.brandBadgeText}>~~~ tidal</Text>
              </View>
            </View>

            <Text style={styles.backedLabel}>Backed By:</Text>
            <View style={styles.partnerGrid}>
              <Text style={styles.partnerTxt}>Google <Text style={styles.thin}>FOR STARTUPS</Text></Text>
              <View style={styles.row}>
                 <MaterialCommunityIcons name="rhombus" size={10} color="#b1b1b1" />
                 <Text style={styles.partnerTxt}> BINANCE</Text>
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
    backgroundColor: "#000" 
},
  scrollContent: { 
    flexGrow: 1, 
    paddingBottom: 50 
},
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingHorizontal: 20, 
    paddingTop: 15 
},
  logoRow: { 
    flexDirection: "row", 
    alignItems: "center" 
},
  barContainer: { 
    flexDirection: "row", 
    alignItems: "flex-end", 
    gap: 3, 
    marginRight: 10 
},
  bar: { 
    width: 4, 
    borderRadius: 2 
},
  headerBrandText: { 
    color: "white", 
    fontSize: 20, 
    fontWeight: "bold" 
},
  chatCircle: { 
    width: 42,
    height: 42, 
    borderRadius: 21, 
    backgroundColor: "#FFF", 
    justifyContent: "center", 
    alignItems: "center" 
},
  userBadge: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#111", 
    marginHorizontal: 20, 
    marginTop: 30, 
    padding: 10, 
    borderRadius: 25 
},
  avatarCircle: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    backgroundColor: "#222", 
    justifyContent: "center", 
    alignItems: "center", 
    marginRight: 12
},
  userNameText: { 
    color: "white", 
    fontSize: 14, 
    fontWeight: "600" 
},
  mainContent: { 
    paddingHorizontal: 20, 
    marginTop: 45 
},
  titleText: { 
    color: "white", 
    fontSize: 30, 
    fontWeight: "bold", 
    marginBottom: 40 
},
  label: { 
    color: "#666", 
    fontSize: 13, 
    marginBottom: 12 
},
  inputBox: { 
    flexDirection: "row", 
    alignItems: "center", 
    borderBottomWidth: 1, 
    borderBottomColor: "#222", 
    height: 55, 
    paddingHorizontal: 5 
},
  iconGap: { 
    marginRight: 15 
},
  textInput: { 
    flex: 1, 
    color: "white", 
    fontSize: 17 
},
  forgotAnchor: { 
    alignSelf: "flex-end", 
    marginTop: 15 
},
  forgotText: { 
    color: "white", 
    fontWeight: "bold", 
    fontSize: 14 
},
  bioContainer: { 
    alignItems: "center", 
    marginVertical: 45 
},
  bioCircle: { 
    width: 85, 
    height: 85, 
    borderRadius: 42.5, 
    backgroundColor: "#F8F9FA", 
    justifyContent: "center", 
    alignItems: "center" 
},
  primaryButton: { 
    backgroundColor: "#111827", 
    height: 62, 
    borderRadius: 31, 
    justifyContent: "center", 
    alignItems: "center" 
},
  buttonLabel: { 
    color: "white", 
    fontSize: 16, 
    fontWeight: "bold" 
},
  switchBox: { 
    flexDirection: "row", 
    justifyContent: "center", 
    marginTop: 30 
},
  lightText: { 
    color: "white",
    fontSize: 14
},
  orangeLink: { 
    color: "#F59E0B", 
    fontWeight: "bold", 
    fontSize: 14 
},
  footerStack: { 
    marginTop: 50, 
    alignItems: "center" 
},
  statusRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 15 
},
  footerSmallText: { 
    color: "#FFF", 
    fontSize: 12 
},
  brandBadge: { 
    backgroundColor: "#1E3A8A", 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 4 
},
  brandBadgeText: { 
    color: "#FFF", 
    fontSize: 12, 
    fontWeight: "bold" 
},
  backedLabel: { 
    color: "#444", 
    fontSize: 10, 
    fontWeight: "bold", 
    marginBottom: 10, 
    letterSpacing: 1 
},
  partnerGrid: { 
    flexDirection: "row", 
    gap: 20 
},
  partnerTxt: { 
    color: "#444", 
    fontSize: 11, 
    fontWeight: "bold" 
},
  thin: { 
    fontWeight: "300" 
},
  row: { 
    flexDirection: "row", 
    alignItems: "center" 
}
});