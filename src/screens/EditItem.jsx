import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../assets/theme';
import {
  ArrowLeft,
  Laptop,
  BookOpen,
  Shirt,
  Star,
  FileText,
  Gem,
  ImagePlus,
  X,
} from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import ActionButton from '../components/ActionButton';
import { supabase } from '../libs/supabase';

const CATEGORIES = [
  { name: 'Elektronik', icon: Laptop },
  { name: 'Buku', icon: BookOpen },
  { name: 'Pakaian', icon: Shirt },
  { name: 'Koleksi', icon: Star },
  { name: 'Dokumen', icon: FileText },
  { name: 'Lainnya', icon: Gem },
];

const CONDITIONS = ['Baru', 'Baik', 'Perlu Perawatan'];
const ORIGINS = ['Beli', 'Hadiah', 'Warisan', 'Lainnya'];
const STATUSES = ['Dimiliki', 'Dipinjamkan', 'Dijual'];

export default function EditItem({ navigation, route }) {
  const { itemId } = route.params;

  const [itemData, setItemData] = useState({ name: '', value: '', date: '' });
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedCondition, setSelectedCondition] = useState(null);
  const [selectedOrigin, setSelectedOrigin] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleChange = (key, val) => setItemData((prev) => ({ ...prev, [key]: val }));

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data, error } = await supabase
          .from('items')
          .select('*')
          .eq('id', itemId)
          .single();
        if (error) throw error;
        setItemData({ name: data.name || '', value: data.value || '', date: data.date || '' });
        setImage(data.image || null);
        setOldImage(data.image || null);
        setSelectedCategory(data.category || null);
        setSelectedCondition(data.condition || null);
        setSelectedOrigin(data.origin || null);
        setSelectedStatus(data.status || null);
      } catch (e) {
        console.error(e);
        Alert.alert('Error', 'Gagal memuat data barang.');
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [itemId]);

  const handleImagePick = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Izin diperlukan', 'Akses galeri dibutuhkan untuk memilih foto.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });
    if (!result.canceled) {
      const manipulated = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1920 } }],
        { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG },
      );
      setImage(manipulated.uri);
    }
  };

  const handleUpdate = async () => {
    if (!itemData.name.trim()) {
      Alert.alert('Error', 'Nama barang tidak boleh kosong.');
      return;
    }
    if (!image) {
      Alert.alert('Error', 'Foto barang wajib ada.');
      return;
    }
    setSaving(true);
    try {
      let publicUrl = oldImage;
      // Upload image baru hanya jika berubah (URI lokal, bukan URL Supabase lama)
      if (image !== oldImage) {
        const ext = image.split('.').pop();
        const filename = `${Date.now()}.${ext}`;
        const fileBlob = await fetch(image);
        const arrayBuffer = await fileBlob.arrayBuffer();
        const { error: uploadError } = await supabase.storage
          .from('kurashi')
          .upload(filename, arrayBuffer, { contentType: 'image/jpeg', upsert: true });
        if (uploadError) throw uploadError;
        const { data: { publicUrl: newUrl } } = supabase.storage.from('kurashi').getPublicUrl(filename);
        publicUrl = newUrl;
      }

      const { error } = await supabase.from('items').update({
        name: itemData.name,
        category: selectedCategory || '',
        condition: selectedCondition || '',
        origin: selectedOrigin || '',
        date: itemData.date,
        value: itemData.value,
        status: selectedStatus || '',
        image: publicUrl,
      }).eq('id', itemId);
      if (error) throw error;

      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Error', e.message || 'Gagal menyimpan perubahan.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background() }}>
        <ActivityIndicator size="large" color={colors.primary()} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background()} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.7}>
            <ArrowLeft size={20} color={colors.text()} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Barang</Text>
          <View style={styles.backBtn} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Foto Barang */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Foto Barang</Text>
            {image ? (
              <View style={styles.imagePreviewWrap}>
                <Image source={{ uri: image }} style={styles.imagePreview} />
                <TouchableOpacity style={styles.imageRemoveBtn} onPress={() => setImage(null)}>
                  <X size={16} color={colors.white()} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.imagePicker} onPress={handleImagePick} activeOpacity={0.7}>
                <ImagePlus size={28} color={colors.muted()} />
                <Text style={styles.imagePickerText}>Pilih dari Galeri</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Nama Barang */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Nama Barang</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Contoh: MacBook Air M2"
              placeholderTextColor={colors.muted()}
              value={itemData.name}
              onChangeText={(text) => handleChange('name', text)}
            />
          </View>

          {/* Kategori */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Kategori</Text>
            <View style={styles.chipWrap}>
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.name;
                return (
                  <TouchableOpacity
                    key={cat.name}
                    style={[styles.chip, isActive && styles.chipActive]}
                    onPress={() => setSelectedCategory(cat.name)}
                    activeOpacity={0.7}
                  >
                    <Icon size={14} color={isActive ? colors.white() : colors.primary()} />
                    <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{cat.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Kondisi + Asal */}
          <View style={styles.rowFields}>
            <View style={styles.halfField}>
              <Text style={styles.fieldLabel}>Kondisi</Text>
              <View style={styles.optionList}>
                {CONDITIONS.map((c) => {
                  const isActive = selectedCondition === c;
                  return (
                    <TouchableOpacity
                      key={c}
                      style={[styles.optionItem, isActive && styles.optionItemActive]}
                      onPress={() => setSelectedCondition(c)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.optionText, isActive && styles.optionTextActive]}>{c}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
            <View style={styles.halfField}>
              <Text style={styles.fieldLabel}>Asal</Text>
              <View style={styles.optionList}>
                {ORIGINS.map((o) => {
                  const isActive = selectedOrigin === o;
                  return (
                    <TouchableOpacity
                      key={o}
                      style={[styles.optionItem, isActive && styles.optionItemActive]}
                      onPress={() => setSelectedOrigin(o)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.optionText, isActive && styles.optionTextActive]}>{o}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Estimasi Nilai */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Estimasi Nilai</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Contoh: 5000000"
              placeholderTextColor={colors.muted()}
              keyboardType="numeric"
              value={itemData.value}
              onChangeText={(text) => handleChange('value', text)}
            />
          </View>

          {/* Tanggal */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Tanggal Perolehan</Text>
            <TextInput
              style={styles.textInput}
              placeholder="DD / MM / YYYY"
              placeholderTextColor={colors.muted()}
              value={itemData.date}
              onChangeText={(text) => handleChange('date', text)}
            />
          </View>

          {/* Status */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Status</Text>
            <View style={styles.chipWrap}>
              {STATUSES.map((s) => {
                const isActive = selectedStatus === s;
                return (
                  <TouchableOpacity
                    key={s}
                    style={[styles.chip, isActive && styles.chipActive]}
                    onPress={() => setSelectedStatus(s)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{s}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <ActionButton label="Simpan Perubahan" onPress={handleUpdate} style={styles.submitBtn} />
        </ScrollView>
      </KeyboardAvoidingView>

      {saving && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary()} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background() },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.surface(),
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontFamily: 'Playfair-SemiBold', fontSize: 18, color: colors.text() },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40, gap: 20 },
  fieldGroup: { gap: 8 },
  fieldLabel: { fontFamily: 'DM-SemiBold', fontSize: 13, color: colors.text(), letterSpacing: 0.3 },
  textInput: {
    fontFamily: 'DM-Regular', fontSize: 14, color: colors.text(),
    backgroundColor: colors.white(), borderWidth: 1, borderColor: colors.border(),
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20,
    backgroundColor: colors.surface(), borderWidth: 1, borderColor: colors.border(),
  },
  chipActive: { backgroundColor: colors.primary(), borderColor: colors.primary() },
  chipText: { fontFamily: 'DM-Medium', fontSize: 12, color: colors.text() },
  chipTextActive: { color: colors.white() },
  rowFields: { flexDirection: 'row', gap: 12 },
  halfField: { flex: 1, gap: 8 },
  optionList: { gap: 6 },
  optionItem: {
    paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10,
    backgroundColor: colors.surface(), borderWidth: 1, borderColor: colors.border(),
    alignItems: 'center',
  },
  optionItemActive: { backgroundColor: colors.primary(0.1), borderColor: colors.primary() },
  optionText: { fontFamily: 'DM-Medium', fontSize: 12, color: colors.text() },
  optionTextActive: { color: colors.primary(), fontFamily: 'DM-SemiBold' },
  submitBtn: { marginTop: 4 },
  imagePicker: {
    height: 160,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border(),
    backgroundColor: colors.surface(),
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  imagePickerText: {
    fontFamily: 'DM-Medium',
    fontSize: 13,
    color: colors.muted(),
  },
  imagePreviewWrap: {
    position: 'relative',
    borderRadius: 14,
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: 180,
    borderRadius: 14,
  },
  imageRemoveBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center', alignItems: 'center',
  },
});
