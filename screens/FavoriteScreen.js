
import { View, Text } from "react-native";
import MealsList from "../components/MealsList/MealsList";
import { useContext } from "react";
import { FavoritesContext } from "../store/context/favorites-context";
import { MEALS } from "../data/dummy-data";
import { useSelector, useStore } from "react-redux";

function FavoriteScreen() {

    const favoriteMealIds = useSelector(state => state.favorites.ids);

    const favoriteMeal = MEALS.filter((meal) =>
        favoriteMealIds.includes(meal.id)
    );

    if (favoriteMeal.length === 0) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>You have no favorite meals yet. Start adding some!</Text>
            </View>
        );
    }

    return (
        <MealsList items={favoriteMeal}></MealsList>
    );
}

export default FavoriteScreen;

