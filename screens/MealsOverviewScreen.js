import { View, Text, StyleSheet, FlatList } from "react-native";
import { useRoute } from '@react-navigation/native';
import { CATEGORIES, MEALS } from "../data/dummy-data";
import MealItem from "../components/MealsList/MealItem";
import { useLayoutEffect } from "react";
import MealsList from "../components/MealsList/MealsList";

function MealsOverviewScreen({ navigation, route }) {
    const catId = route.params.categoryId;

    const displayedMeals = MEALS.filter(mealItem => {
        return mealItem.categoryIds.indexOf(catId) >= 0;
    });

    useLayoutEffect(() => {
        const categotryTitle = CATEGORIES.find(category => category.id === catId).title;
        navigation.setOptions({
            title: categotryTitle
        }, [navigation, catId]);
    })

    return <MealsList items={displayedMeals} ></MealsList>
}

export default MealsOverviewScreen;

