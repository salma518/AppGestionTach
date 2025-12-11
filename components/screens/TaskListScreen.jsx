import React, { useState } from "react";
import { TextInput, View,Text,Button} from "react-native";
export default function TaskListScreen({route,navigation}){
    const [Tasks,SetTasks]=useState([])
    return(
        <View>
            {
                Tasks && Tasks.map((e,i)=>(
                    <Text onPress={navigation.navigate("TaskDetails",{tache:e,numero_tache:i+1})}> tache {i+1} nom_tache : {e}</Text>
                ))
            }
            <Button title="Ajouter une tache" onPress={()=>navigation.navigate("AddTask",{tab_tasks:Tasks,setTabs:SetTasks})}/>
        </View>
    )
}