import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function App() {
  const [name, setName] = useState("");
  const [institute, setInstitute] = useState("");
  const [dept, setDept] = useState("");
  const [session, setSession] = useState("");
  const [codeforcesId, setCodeforcesId] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = () => {
    alert("Form Submitted Successfully 🚀");
    console.log({
      name,
      institute,
      dept,
      session,
      codeforcesId,
      gender,
    });
  };

  const RadioButton = ({ label, value }) => (
    <TouchableOpacity
      style={styles.radioContainer}
      onPress={() => setGender(value)}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.radioOuter,
          gender === value && styles.radioOuterActive,
        ]}
      >
        {gender === value && <View style={styles.radioInner} />}
      </View>
      <Text style={styles.radioText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>CSE Programming Contest 2026</Text>
        <Text style={styles.subtitle}>Registration Form</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        {/* Name */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#94a3b8"
          value={name}
          onChangeText={setName}
        />

        {/* Institute */}
        <Text style={styles.label}>Institute</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your institute"
          placeholderTextColor="#94a3b8"
          value={institute}
          onChangeText={setInstitute}
        />

        {/* Department */}
        <Text style={styles.label}>Department</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your department"
          placeholderTextColor="#94a3b8"
          value={dept}
          onChangeText={setDept}
        />

        {/* FIXED Session Picker */}
        <Text style={styles.label}>Session</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={session}
            onValueChange={(itemValue) => setSession(itemValue)}
            mode="dropdown"
            dropdownIconColor="#38bdf8"
            style={styles.picker}
          >
            <Picker.Item label="Select Session" value="" color="#000000" />
            <Picker.Item label="2020-2021" value="2020-2021" color="#000000" />
            <Picker.Item label="2021-2022" value="2021-2022" color="#000000" />
            <Picker.Item label="2022-2023" value="2022-2023" color="#000000" />
            <Picker.Item label="2023-2024" value="2023-2024" color="#000000" />
          </Picker>
        </View>

        {/* Codeforces */}
        <Text style={styles.label}>Codeforces ID</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Codeforces handle"
          placeholderTextColor="#94a3b8"
          value={codeforcesId}
          onChangeText={setCodeforcesId}
        />

        {/* Gender Radio */}
        <Text style={styles.label}>Gender</Text>
        <View style={styles.radioGroup}>
          <RadioButton label="Male" value="male" />
          <RadioButton label="Female" value="female" />
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit Registration</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#38bdf8",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 6,
  },
  card: {
    margin: 16,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  label: {
    color: "#e2e8f0",
    fontSize: 15,
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#020617",
    color: "#ffffff",
    padding: 15,
    borderRadius: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1e293b",
    fontSize: 15,
  },
  pickerWrapper: {
    backgroundColor: "#020617",
    borderRadius: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1e293b",
    overflow: "hidden",
    height: 55,
    justifyContent: "center",
  },
  picker: {
    height: 55,
    color: "#ffffff", // closed text (dark theme)
    backgroundColor: "#020617",
    ...(Platform.OS === "android" && {
      paddingHorizontal: 10,
    }),
  },
  radioGroup: {
    flexDirection: "row",
    marginBottom: 25,
    gap: 25,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioOuter: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#38bdf8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  radioOuterActive: {
    borderColor: "#22c55e",
  },
  radioInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: "#22c55e",
  },
  radioText: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    elevation: 6,
  },
  buttonText: {
    color: "#020617",
    fontSize: 18,
    fontWeight: "bold",
  },
});