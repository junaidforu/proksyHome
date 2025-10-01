import React, { useEffect, useState, useRef } from "react";
import { launchImageLibrary } from 'react-native-image-picker';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  ActivityIndicator,
} from "react-native";
import CustomDropdown from "../components/CustomDropdown";
import {
  fetchCountries,
  fetchStates,
  fetchCities,
  fetchGenders,
  fetchStreams,
  fetchSpecialities,
  submitForm,
} from "../Api/api";

const Signup = () => {
  const primaryColor = '#000041';
  const backgroundColor = '#F7F9FC';
  const placeholderColor = '#000';

  // Refs for focusing
  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const ageRef = useRef<TextInput>(null);
  const practiceRef = useRef<TextInput>(null);

const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: null,
    country: null,
    state: null,
    city: null,
    stream: null,
    speciality: null,
    practiceTitle: "",
    profilePic: null,
    idProof: null,
    qualificationProof: null,
  });



 

  const [errors, setErrors] = useState<any>({});
  const [countries, setCountries] = useState<any[]>([]);
  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [genders, setGenders] = useState<any[]>([]);
  const [streams, setStreams] = useState<any[]>([]);
  const [specialities, setSpecialities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // File pickers
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [idProof, setIdProof] = useState<string | null>(null);
  const [qualificationProof, setQualificationProof] = useState<string | null>(null);

  // Load dropdown data
  useEffect(() => {
    (async () => {
      const [countriesData, gendersData, streamsData, specialitiesData] = await Promise.all([
        fetchCountries(),
        fetchGenders(),
        fetchStreams(),
        fetchSpecialities()
      ]);
      setCountries(countriesData);
      setGenders(gendersData);
      setStreams(streamsData);
      setSpecialities(specialitiesData);
      setLoading(false);
    })();
  }, []);

  // Fetch states & cities
  useEffect(() => {
    if (form.country?.id) {
      fetchStates(form.country.id).then(setStates);
      setForm({ ...form, state: null, city: null });
      setCities([]);
    }
  }, [form.country]);

  useEffect(() => {
    if (form.state?.id) {
      fetchCities(form.state.id).then(setCities);
      setForm({ ...form, city: null });
    }
  }, [form.state]);

  useEffect(() => {
    if (form.stream?.stream_id) {
       console.log("Selected Stream ID:", form.stream.stream_id); // <-- check value
     fetchSpecialities(form.stream.stream_id).then((res) => {
        console.log("Fetched Specialities:", res); // <-- check API response
        setSpecialities(res);
      });
      setForm({ ...form, speciality: null });
    }
  }, [form.stream]);

  

  const handleFilePick = (type: 'idProof' | 'qualificationProof') => {
    launchImageLibrary(
      { mediaType: 'mixed', selectionLimit: 1 },
      (response) => {
        if (response.didCancel) return;
        if (response.errorCode) console.log('Picker Error:', response.errorMessage);
        if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri || null;
          if (type === 'idProof') setIdProof(uri);
          else setQualificationProof(uri);
        }
      }
    );
  };

  const handleProfilePic = () => {
    launchImageLibrary(
      { mediaType: 'photo', selectionLimit: 1 },
      (response) => {
        if (response.didCancel) return;
        if (response.assets && response.assets.length > 0) {
          setProfilePic(response.assets[0].uri || null);
        }
      }
    );
  };

  // Validation
  const validateForm = () => {
    const newErrors: any = {};
    if (!form.name.trim()) newErrors.name = 'Full Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    if (!form.password.trim()) newErrors.password = 'Password is required';
    if (!form.age) newErrors.age = 'Age is required';
    if (!form.gender) newErrors.gender = 'Please select gender';
    if (!form.country) newErrors.country = 'Please select country';
    if (!form.state) newErrors.state = 'Please select state';
    if (!form.city) newErrors.city = 'Please select city';
    if (!form.stream) newErrors.stream = 'Please select stream';
    if (!form.speciality) newErrors.speciality = 'Please select speciality';
    if (!form.practiceTitle.trim()) newErrors.practiceTitle = 'Practice title is required';
    if (!idProof) newErrors.idProof = 'ID Proof is required';
    if (!qualificationProof) newErrors.qualificationProof = 'Qualification Proof is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async  () => {
    if (!validateForm()) {
      // focus first invalid field
      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      else if (errors.password) passwordRef.current?.focus();
      else if (errors.age) ageRef.current?.focus();
      else if (errors.practiceTitle) practiceRef.current?.focus();
      return;
    }
    setLoading(true);
    try {
      const response = await submitForm(form);
      Alert.alert("Success", response.message || "Signup successful!");
      console.log("API Response:", response);
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
    console.log("Form submitted", form);
    
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={primaryColor} /></View>;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor }}>
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Profile Picture */}
        <View style={styles.profilePicOuterContainer}>
          <View style={styles.profilePicContainer}>
            {profilePic ? (
              <Image source={{ uri: profilePic }} style={styles.avatarImage} />
            ) : (
              <>
                <View style={styles.avatarHead} />
                <View style={styles.avatarBody} />
              </>
            )}
            <TouchableOpacity style={styles.cameraIconContainer} onPress={handleProfilePic}>
              <View style={styles.cameraIconLens} />
              <View style={styles.cameraIconBody} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Inputs */}
        // Inside Signup component
        <TextInput 
          ref={nameRef} 
          style={styles.input} 
          placeholder="Name" 
          value={form.name} 
          onChangeText={(text) => {
            setForm({ ...form, name: text });
            setErrors({ ...errors, name: undefined });
          }} 
          placeholderTextColor={placeholderColor} 
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        <TextInput 
          ref={emailRef} 
          style={styles.input} 
          placeholder="Email" 
          value={form.email} 
          onChangeText={(text) => {
            setForm({ ...form, email: text });
            setErrors({ ...errors, email: undefined });
          }} 
          keyboardType="email-address" 
          placeholderTextColor={placeholderColor} 
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <TextInput 
          ref={passwordRef} 
          style={styles.input} 
          placeholder="Password" 
          value={form.password} 
          onChangeText={(text) => {
            setForm({ ...form, password: text });
            setErrors({ ...errors, password: undefined });
          }} 
          secureTextEntry 
          placeholderTextColor={placeholderColor} 
        />
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        

        <CustomDropdown
          label="Select Age"
          data={Array.from({ length: 83 }, (_, i) => ({ id: `${i + 18} Years`, name: `${i + 18} Years` }))}
          labelKey="name"
          valueKey="id"
          onSelect={(age) => {
            setForm({ ...form, age });
            setErrors({ ...errors, age: undefined });
          }}
        />
        {errors.age && <Text style={styles.errorText}>{errors.age}</Text>}


        {/* Dropdowns with error clearing */}
        <CustomDropdown
          label="Select Gender"
          data={[{ id: "1", name: "Male" }, { id: "2", name: "Female" }, { id: "3", name: "Other" }]}
          labelKey="name"
          valueKey="id"
          onSelect={(gender) => {
            setForm({ ...form, gender });
            setErrors({ ...errors, gender: undefined });
          }}
        />
        {errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}

        <CustomDropdown
          label="Select Country"
          data={countries}
          labelKey="name"
          valueKey="id"
          onSelect={(country) => {
            setForm({ ...form, country });
            setErrors({ ...errors, country: undefined });
          }}
        />
        {errors.country && <Text style={styles.errorText}>{errors.country}</Text>}

        <CustomDropdown
          label="Select State"
          data={states}
          labelKey="name"
          valueKey="id"
          onSelect={(state) => {
            setForm({ ...form, state });
            setErrors({ ...errors, state: undefined });
          }}
        />
        {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}

        <CustomDropdown
          label="Select City"
          data={cities}
          labelKey="city"
          valueKey="id"
          onSelect={(city) => {
            setForm({ ...form, city });
            setErrors({ ...errors, city: undefined });
          }}
        />
        {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}

        <CustomDropdown
          label="Select Stream"
          data={streams}
          labelKey="stream_title"
          valueKey="stream_id"
          onSelect={(stream) => {
            setForm({ ...form, stream });
            setErrors({ ...errors, stream: undefined });
          }}
        />
        {errors.stream && <Text style={styles.errorText}>{errors.stream}</Text>}

        <CustomDropdown
          label="Select Speciality"
          data={specialities}
          labelKey="spec_title"
          valueKey="spec_id"
          
          onSelect={(speciality) => {
            setForm({ ...form, speciality });
            setErrors({ ...errors, speciality: undefined });
          }}
        />
        {errors.speciality && <Text style={styles.errorText}>{errors.speciality}</Text>}

        <TextInput 
          ref={practiceRef} 
          style={styles.input} 
          placeholder="Practice Title" 
          value={form.practiceTitle} 
          onChangeText={(text) => {
            setForm({ ...form, practiceTitle: text });
            setErrors({ ...errors, practiceTitle: undefined });
          }} 
          placeholderTextColor={placeholderColor} 
        />
        {errors.practiceTitle && <Text style={styles.errorText}>{errors.practiceTitle}</Text>}


        {/* File Pickers */}
        <View style={styles.filePickerRow}>
          <TouchableOpacity style={styles.filePickerButton} onPress={() => handleFilePick('idProof')}>
            <Text numberOfLines={1} style={styles.filePickerText}>{idProof ? idProof.split('/').pop()?.substring(0,5)+'...' : 'ID Proof'}</Text>
            <Text>📎</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filePickerButton} onPress={() => handleFilePick('qualificationProof')}>
            <Text numberOfLines={1} style={styles.filePickerText}>{qualificationProof ? qualificationProof.split('/').pop()?.substring(0,5)+'...' : 'Qualification Proof'}</Text>
            <Text>📎</Text>
          </TouchableOpacity>
        </View>
        {errors.idProof && <Text style={styles.errorText}>{errors.idProof}</Text>}
        {errors.qualificationProof && <Text style={styles.errorText}>{errors.qualificationProof}</Text>}

        {/* Signup Button */}
        <TouchableOpacity style={[styles.signupButton, { backgroundColor: primaryColor }]} onPress={handleSignup}>
          <Text style={styles.signupButtonText}>Signup</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  input: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, height: 55, fontSize: 16, color: '#2C3E50', borderWidth: 1, borderColor: '#ccc', marginBottom: 8 ,marginVertical: 7},
  filePickerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16,marginVertical: 7 },
  filePickerButton: { backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, height: 55, borderWidth: 1, borderColor: '#EAECEE', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '48%' },
  filePickerText: { fontSize: 16, color: '#000', flex: 1 },
  profilePicOuterContainer: { alignItems: 'center', marginBottom: 24 },
  profilePicContainer: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#BDC3C7', position: 'relative' },
  avatarHead: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#BDC3C7', position: 'absolute', top: 25 },
  avatarBody: { width: 80, height: 50, backgroundColor: '#BDC3C7', position: 'absolute', bottom: -1, borderTopLeftRadius: 40, borderTopRightRadius: 40 },
  avatarImage: { width: '100%', height: '100%', borderRadius: 60 },
  cameraIconContainer: { position: 'absolute', bottom: 0, right: 0, width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#000041', justifyContent: 'center', alignItems: 'center' },
  cameraIconBody: { width: 18, height: 12, borderRadius: 4, borderWidth: 2, borderColor: '#000041' },
  cameraIconLens: { position: 'absolute', width: 8, height: 8, borderRadius: 4, borderWidth: 2, borderColor: '#000041' },
  signupButton: { height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginTop: 8, marginBottom: 20 },
  signupButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  errorText: { color: 'red', fontSize: 14, marginBottom: 8 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
