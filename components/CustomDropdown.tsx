import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";

type CustomDropdownProps = {
  label: string;
  data: any[];
  labelKey?: string; // key to show in the dropdown
valueKey?: string; // key to show in the dropdown
  onSelect: (item: any, value: number | string) => void;
};

const CustomDropdown = ({ label, data, labelKey = "name", valueKey = "name", onSelect }: CustomDropdownProps) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState(label);

  return (
    <View>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setModalVisible(true)}
      >
        <Text>{selected}</Text>
        <Text>▼</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <FlatList
              data={data}
              keyExtractor={(item) => item.valueKey}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    setSelected(item[labelKey]); // use dynamic key
                    onSelect(item, item[valueKey]);
                    setModalVisible(false);
                  }}
                >
                  <Text>{item[labelKey]}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: "#fff" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CustomDropdown;

const styles = StyleSheet.create({
    //backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, height: 55, fontSize: 16, color: '#2C3E50', borderWidth: 1, borderColor: '#EAECEE', marginBottom: 16
  dropdown: {
    backgroundColor: '#FFFFFF', 
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 12,
    marginVertical: 7,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 16,
    color: '#2C3E50',
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 10,
    padding: 20,
    maxHeight: "70%",
  },
  option: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  closeButton: {
    backgroundColor: "#263a90",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});
