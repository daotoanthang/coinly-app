import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { Button } from '@react-navigation/elements';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-swiper';


export default function HomeScreen() {
  const { t } = useTranslation();
  const swiperRef = useRef<Swiper | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [0, 1, 2];

  const features = [
    { icon: require('@/assets/images/cut-money.png'), text: t('getStartedScreen.cutMoney') },
    { icon: require('@/assets/images/save-money.png'), text: t('getStartedScreen.growYourMoney') },
    { icon: require('@/assets/images/money.png'), text: t('getStartedScreen.placeMoney') },
  ];

  const handlePaginationPress = (index: number) => {
    swiperRef.current?.scrollBy(index - activeSlide);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}><Image source={require('@/assets/images/logo.png')} style={styles.logo} />
        <LanguageSwitcher /></View>
      <Swiper
        ref={swiperRef}
        style={styles.wrapper}
        loop
        showsPagination={false}
        onIndexChanged={setActiveSlide}
      >
        {slides.map((slide) => (
          <View key={slide} style={styles.slide}>
            <View style={styles.features}>
              {features.map((feature) => (
                <View key={feature.text} style={styles.feature}>
                  <View style={styles.wrapperFeatureLogo}>
                    <Image source={feature.icon} style={styles.logoFeature} />
                  </View>
                  <Text style={styles.featureText}>{feature.text}</Text>
                </View>
              ))}
            </View>

            <View style={styles.slideBottom}>
              <Text style={styles.descriptionText}>{t('getStartedScreen.simpleWayToTakeCareOfYourFinances')}</Text>
              <View style={styles.paginationContainer}>
                {slides.map((_, index) => (
                  <TouchableOpacity
                    key={`pagination-${index}`}
                    onPress={() => handlePaginationPress(index)}
                    style={[styles.paginationDot, activeSlide === index && styles.paginationDotActive]}
                  />
                ))}
              </View>
            </View>
          </View>
        ))}
      </Swiper>

      <View style={styles.Actions}>
        <Button action={{ type: 'navigate', payload: { screen: 'SignUp' } }} style={styles.button}>{t('getStartedScreen.signUp')}</Button>
        <Button action={{ type: 'navigate', payload: { screen: 'SignIn' } }} style={styles.button}>{t('getStartedScreen.signIn')}</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  Actions: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 40,
  },
  button: {
    width: '100%',
  },
  container: {
    flex: 1,
    alignItems: 'stretch',
    backgroundColor: 'white',
    justifyContent: 'flex-start',
    gap: 12,
    paddingHorizontal: 16,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  logo: {
    width: 150,
    height: 150,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  wrapper: {
    width: '100%',
    height: 260,
    marginTop: 8,
  },
  features: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: 12,
  },
  slide: {
    flex: 1,
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    paddingVertical: 10,
  },
  feature: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 12,
  },
  featureText: {
    flex: 1,
    textAlign: 'left',
  },
  descriptionText: {
    width: '100%',
    textAlign: 'center',
  },
  slideBottom: {
    width: '100%',
    gap: 10,
  },
  paginationContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  paginationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D1D5DB',
  },
  paginationDotActive: {
    backgroundColor: '#111827',
  },
  logoFeature: {
    width: 30,
    height: 30,
  },
  wrapperFeatureLogo: {
    width: 50,
    height: 50,
    backgroundColor: 'lightgray',
    borderRadius: 55,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
