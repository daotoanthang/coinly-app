import i18n from '@/i18n';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const LANG_OPTIONS = [
    { value: 'en', label: 'English', flag: require('@/assets/images/united-states.png') },
    { value: 'vi', label: 'Vietnam', flag: require('@/assets/images/viet-nam.png') },
] as const;

type LangValue = (typeof LANG_OPTIONS)[number]['value'];

export default function LanguageSwitcher() {
    // `useTranslation()` forces re-render when `i18n.language` changes.
    useTranslation();
    const [open, setOpen] = useState(false);
    const currentLang = (i18n.language?.toLowerCase?.() ?? 'en') as LangValue;

    const selected = useMemo(() => {
        return LANG_OPTIONS.find((o) => o.value === currentLang) ?? LANG_OPTIONS[0];
    }, [currentLang]);

    return (
        <View>
            <TouchableOpacity
                onPress={() => setOpen(true)}
                style={styles.trigger}
                activeOpacity={0.8}
                accessibilityRole="button">
                <Image source={selected.flag} style={styles.flag} />
                <Text style={styles.triggerText}>{selected.label}</Text>
            </TouchableOpacity>

            <Modal
                transparent
                visible={open}
                animationType="fade"
                onRequestClose={() => setOpen(false)}>
                <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />

                <View style={styles.sheet}>
                    {LANG_OPTIONS.map((opt) => {
                        const isActive = opt.value === selected.value;

                        return (
                            <TouchableOpacity
                                key={opt.value}
                                style={[styles.option, isActive && styles.optionActive]}
                                onPress={() => {
                                    setOpen(false);
                                    i18n.changeLanguage(opt.value).catch(() => { });
                                }}>
                                <Image source={opt.flag} style={styles.flag} />
                                <Text style={[styles.optionText, isActive && styles.optionTextActive]}>
                                    {opt.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    trigger: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E5E7EB',
        backgroundColor: '#FFFFFF',
    },
    triggerText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    flag: {
        width: 24,
        height: 24,
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.25)',
    },
    sheet: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        padding: 16,
        paddingBottom: 24,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        gap: 10,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 12,
        backgroundColor: '#F9FAFB',
    },
    optionActive: {
        backgroundColor: '#EEF2FF',
    },
    optionText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#111827',
    },
    optionTextActive: {
        color: '#3730A3',
        fontWeight: '700',
    },
});