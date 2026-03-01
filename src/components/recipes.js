import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

// This component now represents a single card in your grid
export default function ArticleCard({ item, index, navigation }) {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("RecipeDetail", { ...item })}
      style={[
        styles.cardContainer, 
        { 
          paddingLeft: index % 2 === 0 ? 0 : wp(2), 
          paddingRight: index % 2 === 0 ? wp(2) : 0 
        }
      ]}
      testID="articleDisplay"
    >
      <Image 
        source={{ uri: item.recipeImage }} 
        style={[styles.articleImage, { height: index % 3 === 0 ? hp(25) : hp(35) }]} 
        testID="imageContainer"
      />
      <Text style={styles.articleText}>
        {item.recipeName.length > 20 ? item.recipeName.slice(0, 20) + "..." : item.recipeName}
      </Text>
      <Text style={styles.articleDescription} testID="recipeDescp">
        {item.cookingDescription.slice(0, 50)}...
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    marginBottom: hp(1.5),
  },
  articleImage: {
    width: "100%",
    borderRadius: 35,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  articleText: {
    fontSize: hp(1.5),
    fontWeight: "600",
    color: "#52525B",
    marginTop: hp(0.5),
  },
  articleDescription: {
    fontSize: hp(1.2),
    color: "#6B7280",
    marginTop: hp(0.5),
  },
});