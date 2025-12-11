import React, { useState } from "react";
import {Button, TextInput, View ,Text} from "react-native";

export default function AddTaskScreen({route,navigation}){
    const [Task,setTask]=useState("")
    const {tab_tasks,setTabs} = route.params
    
    return(
        <View>
            <Text>Task :</Text>
            <TextInput keyboardType="text" value={Task} placeholder="Ajouter une task" onChangeText={(value)=>setTask(value)}></TextInput>
            <Button title="Ajouter Tache" onPress={()=>{
                setTabs([...tab_tasks,Task])
                setTask("")
            }}/>
            <Button title="Retour a l'acceuil" onPress={()=>navigation.goBack()}/>
        </View>
    )
}