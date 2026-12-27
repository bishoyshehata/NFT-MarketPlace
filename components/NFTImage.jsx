import { View, StyleSheet, Image, StatusBar } from "react-native";
import React from "react";
import { AntDesign, Feather } from "@expo/vector-icons";
import { COLORS } from "../constants";
import CustomButton from "./custom_button";

const NFTImage = ({ image, imageStyles, love, arrow, pressHandler }) => {
  return (
    <View style={styles.container}>
      <Image source={image} style={imageStyles} resizeMode="cover" />
      {love && (
        <CustomButton
          stylesButton={styles.buttonHeart}
          Icon={<AntDesign name="heart" size={20} color={COLORS.second} />}
        />
      )}
      {arrow && (
        <CustomButton
          stylesButton={styles.buttonArrow}
          Icon={<Feather name="arrow-left" size={20} color={COLORS.second} />}
          pressHandler={pressHandler && pressHandler}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "relative",
  },

  buttonHeart: {
    position: "absolute",
    top: StatusBar.currentHeight + 10,
    right: 10,
    backgroundColor: COLORS.white,
    padding: 10,
    borderRadius: 40,
  },
  buttonArrow: {
    position: "absolute",
    top: StatusBar.currentHeight + 10,
    left: 10,
    backgroundColor: COLORS.white,
    padding: 10,
    borderRadius: 40,
  },
});

export default NFTImage;
