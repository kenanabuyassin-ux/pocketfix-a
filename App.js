import React, { useEffect, useState } from 'react';
import { Alert, I18nManager, Image, Linking, Pressable, SafeAreaView, ScrollView, Text, TextInput, View, useColorScheme, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Updates from 'expo-updates';
import * as FS from 'expo-file-system/legacy';
import * as Battery from 'expo-battery';
import * as Network from 'expo-network';
import * as Picker from 'expo-image-picker';
import * as Docs from 'expo-document-picker';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as IM from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';
import { S, G } from './src/i18n';
import { scan } from './src/scam';

const API = process.env.EXPO_PUBLIC_API_URL;
const mb = (n) => (n / 1048576).toFixed(2) + ' MB';
const icons = { device: 'phone-portrait', files: 'copy', pdf: 'document', zip: 'contract', scam: 'shield-checkmark', guides: 'build', ai: 'sparkles' };

export default function App() {
  const system = useColorScheme();
  const [lang, setLang] = useState('en');
  const [dark, setDark] = useState(null);
  const [page, setPage] = useState(null);
  const [out, setOut] = useState('');
  const [text, setText] = useState('');
  const [img, setImg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [guide, setGuide] = useState(null);
  const isDark = dark ?? system === 'dark';
  const c = isDark ? { bg: '#111318', card: '#1c1f27', fg: '#f2f3f7', a: '#8fa8ff' } : { bg: '#f6f5fb', card: '#fff', fg: '#20222b', a: '#4f63c6' };
  const t = (k) => S[k][lang];

  useEffect(() => { AsyncStorage.getItem('lang').then((l) => l && setLang(l)).catch(() => {}); }, []);
  const changeLang = async (l) => {
    setLang(l);
    await AsyncStorage.setItem('lang', l);
    const rtl = l !== 'en';
    if (I18nManager.isRTL !== rtl) {
      I18nManager.allowRTL(rtl); I18nManager.forceRTL(rtl);
      Updates.reloadAsync().catch(() => Alert.alert('Restart the app to apply layout direction'));
    }
  };
  const open = (p) => { setPage(p); setOut(''); setText(''); setImg(null); setGuide(null); };
  const run = async (fn) => { setBusy(true); try { await fn(); } catch (e) { setOut(String(e.message || e)); } finally { setBusy(false); } };

  const device = async () => {
    const [free, total, p, n] = await Promise.all([FS.getFreeDiskStorageAsync(), FS.getTotalDiskCapacityAsync(), Battery.getPowerStateAsync(), Network.getNetworkStateAsync()]);
    const level = p.batteryLevel < 0 ? '—' : Math.round(p.batteryLevel * 100) + '%';
    setOut(`${t('free')}: ${mb(free)} / ${mb(total)}\n${t('battery')}: ${level}\n${t('saver')}: ${p.lowPowerMode ? '✓' : '✗'}\n${t('net')}: ${n.type} ${n.isInternetReachable ? '✓' : '✗'}\n\n${t('limit')}`);
  };
  const duplicates = async () => {
    const r = await Docs.getDocumentAsync({ multiple: true, copyToCacheDirectory: true });
    if (r.canceled) return;
    const groups = {};
    for (const f of r.assets) {
      const i = await FS.getInfoAsync(f.uri, { md5: true });
      (groups[i.md5 + i.size] ||= []).push(f.name);
    }
    const d = Object.values(groups).filter((g) => g.length > 1);
    setOut(d.length ? d.map((g) => g.join('\n')).join('\n\n') : t('noDup'));
  };
  const pickImages = (multi) => Picker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: multi, quality: 1 });
  const pdf = async () => {
    const r = await pickImages(true);
    if (r.canceled) return;
    let html = '';
    for (const a of r.assets) {
      const j = await IM.manipulateAsync(a.uri, a.width > 1600 ? [{ resize: { width: 1600 } }] : [], { base64: true, compress: 0.8, format: 'jpeg' });
      html += `<div style="page-break-after:always"><img style="max-width:100%;max-height:95vh" src="data:image/jpeg;base64,${j.base64}"></div>`;
    }
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };
  const compress = async () => {
    const r = await pickImages(false);
    if (r.canceled) return;
    const a = r.assets[0];
    const j = await IM.manipulateAsync(a.uri, a.width > 1920 ? [{ resize: { width: 1920 } }] : [], { compress: 0.6, format: 'jpeg' });
    const [x, y] = await Promise.all([FS.getInfoAsync(a.uri), FS.getInfoAsync(j.uri)]);
    setOut(`${mb(x.size)} → ${mb(y.size)}`);
    await Sharing.shareAsync(j.uri);
  };
  const addImage = async () => {
    const r = await pickImages(false);
    if (r.canceled) return;
    const a = r.assets[0];
    setImg(await IM.manipulateAsync(a.uri, a.width > 1400 ? [{ resize: { width: 1400 } }] : [], { base64: true, compress: 0.7, format: 'jpeg' }));
  };
  const ask = (task) => {
    if (!text && !img) return;
    Alert.alert('AI', t('consent'), [{ text: t('back'), style: 'cancel' }, { text: t('send'), onPress: () => run(async () => {
      if (!API) throw new Error('AI server not configured (EXPO_PUBLIC_API_URL)');
      const res = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ task, text, lang, image: img?.base64, device: `${require('react-native').Platform.OS} ${require('react-native').Platform.Version}` }) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error);
      setOut(j.answer);
    }) }]);
  };

  const Btn = ({ label, onPress, icon }) => (
    <Pressable accessibilityRole="button" disabled={busy} onPress={onPress} style={{ backgroundColor: c.card, borderRadius: 18, padding: 16, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      {icon && <Ionicons name={icon} size={24} color={c.a} />}
      <Text style={{ color: c.fg, fontSize: 16, flex: 1 }}>{label}</Text>
    </Pressable>
  );
  const Txt = ({ children }) => <Text selectable style={{ color: c.fg, fontSize: 16, lineHeight: 25, marginVertical: 10 }}>{children}</Text>;
  const hits = page === 'scam' && text ? scan(text) : [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 48 }} keyboardShouldPersistTaps="handled">
        <Text style={{ color: c.a, fontSize: 28, fontWeight: '700', marginBottom: 16 }}>{page ? t(page) : 'PocketFix AI'}</Text>
        {!page ? (<>
          {Object.keys(icons).map((k) => <Btn key={k} icon={icons[k]} label={t(k)} onPress={() => open(k)} />)}
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 }}>
            {[['en', 'English'], ['ar', 'العربية'], ['he', 'עברית']].map(([k, n]) => <Text key={k} onPress={() => changeLang(k)} style={{ color: c.a, padding: 10 }}>{n}</Text>)}
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={24} color={c.a} style={{ padding: 8 }} onPress={() => setDark(!isDark)} />
          </View>
        </>) : (<>
          <Btn icon="arrow-undo" label={t('back')} onPress={() => open(null)} />
          {page === 'device' && <><Btn label={t('check')} onPress={() => run(device)} /><Btn label={t('settings')} onPress={() => Linking.openSettings()} /></>}
          {page === 'files' && <Btn label={t('pick')} onPress={() => run(duplicates)} />}
          {page === 'pdf' && <Btn label={t('pick')} onPress={() => run(pdf)} />}
          {page === 'zip' && <Btn label={t('pick')} onPress={() => run(compress)} />}
          {(page === 'ai' || page === 'scam') && <TextInput multiline value={text} onChangeText={setText} placeholder={t('hint')} placeholderTextColor="#888" style={{ color: c.fg, backgroundColor: c.card, borderRadius: 18, padding: 16, minHeight: 110, marginBottom: 10, textAlignVertical: 'top' }} />}
          {page === 'scam' && !!text && <Txt>{hits.length ? `⚠️ ${t('risk')}:\n• ${hits.join('\n• ')}` : t('safe')}</Txt>}
          {page === 'ai' && <>
            <Btn icon="image" label={t('shot')} onPress={() => run(addImage)} />
            {img && <Image source={{ uri: img.uri }} style={{ height: 180, marginBottom: 10 }} resizeMode="contain" />}
            <Btn label={t('check')} onPress={() => ask('diagnose')} />
            <Btn label={t('ocr')} onPress={() => ask('ocr')} />
            <Btn label={t('tr')} onPress={() => ask('translate')} />
          </>}
          {page === 'guides' && (guide === null
            ? G.map((g, i) => <Btn key={i} label={g[0][lang]} onPress={() => setGuide([i, 0])} />)
            : <><Txt>{guide[1] + 1}. {G[guide[0]][1][guide[1]][lang]}</Txt>
                <Btn label={t('done')} onPress={() => open(null)} />
                <Btn label={t('next')} onPress={() => setGuide(guide[1] + 1 < G[guide[0]][1].length ? [guide[0], guide[1] + 1] : null) || (guide[1] + 1 >= G[guide[0]][1].length && setPage('ai'))} /></>)}
          {busy && <ActivityIndicator color={c.a} />}
          {!!out && <Txt>{out}</Txt>}
        </>)}
      </ScrollView>
    </SafeAreaView>
  );
}
