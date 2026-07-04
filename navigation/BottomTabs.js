import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import CoursesScreen from "../screens/CoursesScreen";
import MeetingsScreen from "../screens/MeetingsScreen";
import ScheduleScreen from "../screens/ScheduleScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarActiveTintColor: "#2563EB",
          tabBarInactiveTintColor: "#94A3B8",

          tabBarStyle: {
            height: 65,
            paddingBottom: 8,
            paddingTop: 8,
            backgroundColor: "#fff",
            borderTopWidth: 0,
            elevation: 10,
          },

          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
          },

          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Mata Kuliah") {
              iconName = "menu-book";
            } else if (route.name === "Pertemuan") {
              iconName = "event-note";
            } else {
              iconName = "calendar-month";
            }

            return (
              <MaterialIcons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },
        })}
      >
        <Tab.Screen
          name="Mata Kuliah"
          component={CoursesScreen}
        />

        <Tab.Screen
          name="Pertemuan"
          component={MeetingsScreen}
        />

        <Tab.Screen
          name="Jadwal"
          component={ScheduleScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}