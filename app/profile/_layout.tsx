import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <>
      <Tabs>
        {/* <Tabs.Screen name="index" options={{ headerShown: false }} /> */}
        <Tabs.Screen name="me" options={{ headerShown: false }} />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({});
