import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BadgePercent, Info, Plus, QrCode, Scroll, ScrollText, Settings, Toolbox, Users } from 'lucide-react-native';

const DanaHomeScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E88E5" />
      
      {/* Header dengan Gradient */}
      <LinearGradient
        colors={['#1E88E5', '#42A5F5']}
        style={styles.header}
      >
        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <View style={styles.tabActive}>
            <Text style={styles.tabTextActive}>Personal</Text>
          </View>
          <TouchableOpacity style={styles.tabInactive}>
            <Text style={styles.tabTextInactive}>Bisnis</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage} />
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.phoneNumberContainer}>
              <Text style={styles.phoneNumber}>08••••••••75</Text>
              <Text style={styles.chevron}>›</Text>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.qrButton}>
                <View style={styles.qrIcon}>
                    <QrCode size={16} color="#FFFFFF" />
                </View>
                <Text style={styles.qrText}>MY QR</Text>
                <Text style={styles.qrChevron}>›</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.xtraButton}>
                <View style={styles.xtraShield}>
                  <Text style={styles.xtraShieldText}>🛡️</Text>
                </View>
                <Text style={styles.xtraText}>Xtra Protection</Text>
                <Text style={styles.xtraChevron}>›</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Premium Upgrade Banner */}
        <View style={styles.premiumBanner}>
          <View style={styles.premiumIcon}>
            <Text style={styles.premiumIconText}>💬</Text>
          </View>
          <View style={styles.premiumTextContainer}>
            <Text style={styles.premiumTitle}>Upgrade DANA Premium, Enjoy</Text>
            <Text style={styles.premiumBalance}>Balance limit up to Rp20 mio</Text>
          </View>
          <Text style={styles.premiumChevron}>›</Text>
        </View>

        {/* Main Features Grid */}
        <View style={styles.featuresCard}>
          <View style={styles.featuresRow}>
            <TouchableOpacity style={styles.featureItem}>
              <View style={[styles.featureIcon,]}>
                <Image
                  source={require('@/assets/images/dana-logoo.png')}
                  style={{ width: 40, height: 40 }}
                />
              </View>
              <Text style={styles.featureLabel}>Balance</Text>
              <Text style={styles.featureValue}>Rp754</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.featureItem}>
              <View style={[styles.featureIcon,]}>
                <Plus size={40} color="#1E88E5" />
              </View>
              <Text style={styles.featureLabel}>DANA+</Text>
              <Text style={styles.featureSubtext}>Daily Reward!</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.featureItem}>
              <View style={[styles.featureIcon,]}>
                <Text style={styles.featureIconText}>🎯</Text>
              </View>
              <Text style={styles.featureLabel}>DANA Goals</Text>
              <Text style={styles.featureSubtext}>Create goals!</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.featuresRow}>
            <TouchableOpacity style={styles.featureItem}>
              <View style={[styles.featureIcon, { backgroundColor: '#FF9800' }]}>
                <Users size={40} color="#FFFFFF" />
              </View>
              <Text style={styles.featureLabel}>Family Account</Text>
              <Text style={styles.featureSubtext}>Let's Activate!</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.featureItem}>
              <View style={[styles.featureIcon,]}>
                <Toolbox size={40} color="#FF9800" />
              </View>
              <Text style={styles.featureLabel}>eMAS</Text>
              <Text style={styles.featureSubtext}>Start Investing</Text>
            </TouchableOpacity>

            <View style={styles.featureItem} />
          </View>

          {/* Income & Expense */}
          <View style={styles.incomeExpenseContainer}>
            <View style={styles.incomeBox}>
              <View style={styles.incomeIcon}>
                <Text style={styles.arrowUp}>↑</Text>
              </View>
              <View>
                <Text style={styles.incomeLabel}>Income</Text>
                <Text style={styles.incomeValue}>Rp0</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.expenseBox}>
              <View style={styles.expenseIcon}>
                <Text style={styles.arrowDown}>↓</Text>
              </View>
              <View>
                <Text style={styles.expenseLabel}>Expense</Text>
                <Text style={styles.expenseValue}>Rp0</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <ScrollText size={24} color="#FF9800" />
            </View>
            <Text style={styles.menuText}>My Bills</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <BadgePercent size={24} color="#FF9800" />
            </View>
            <Text style={styles.menuText}>Voucher Promo</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Settings size={24} color="#0077ffff" />
            </View>
            <Text style={styles.menuText}>Settings</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Info size={24} color="#00ff2aff" />
            </View>
            <Text style={styles.menuText}>General Info</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Image
                source={require('@/assets/images/dianadana.jpg')}
                style={{ width: 35, height: 35, borderRadius: 20 }}
              />
            </View>
            <View style={styles.dianaTextContainer}>
              <Text style={styles.menuText}>DIANA is here to help!</Text>
              <Text style={styles.dianaSubtext}>Let's chat if you need assistance</Text>
            </View>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  networkText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  batteryText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
  },
  tabActive: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  tabInactive: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
  },
  tabTextActive: {
    color: '#1E88E5',
    fontWeight: '600',
    fontSize: 14,
  },
  tabTextInactive: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImageContainer: {
    marginRight: 15,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  phoneNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  phoneNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 5,
  },
  chevron: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  qrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  qrIcon: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 16,
    height: 16,
    marginRight: 5,
  },
  qrSquare: {
    width: 6,
    height: 6,
    backgroundColor: '#FFFFFF',
    margin: 1,
  },
  qrText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginRight: 3,
  },
  qrChevron: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  xtraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  xtraShield: {
    width: 16,
    height: 16,
    backgroundColor: '#F44336',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },
  xtraShieldText: {
    fontSize: 10,
  },
  xtraText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 3,
  },
  xtraChevron: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  premiumIcon: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  premiumIconText: {
    fontSize: 32,
  },
  premiumTextContainer: {
    flex: 1,
  },
  premiumTitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  premiumBalance: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  premiumChevron: {
    fontSize: 24,
    color: '#CCC',
    marginLeft: 10,
  },
  featuresCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  featureItem: {
    flex: 1,
    alignItems: 'center',
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureLabel: {
    fontSize: 12,
    color: '#000',
    fontWeight: '600',
    marginBottom: 2,
    textAlign: 'center',
  },
  featureValue: {
    fontSize: 13,
    color: '#1E88E5',
    fontWeight: '600',
  },
  featureSubtext: {
    fontSize: 11,
    color: '#1E88E5',
    fontWeight: '500',
  },
  incomeExpenseContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
  },
  incomeBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  incomeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  arrowUp: {
    fontSize: 18,
    color: '#4CAF50',
  },
  incomeLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  incomeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  divider: {
    width: 1,
    backgroundColor: '#DDD',
    marginHorizontal: 15,
  },
  expenseBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  expenseIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  arrowDown: {
    fontSize: 18,
    color: '#FF9800',
  },
  expenseLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  expenseValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: '#000',
    fontWeight: '500',
  },
  dianaTextContainer: {
    flex: 1,
  },
  dianaSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  menuChevron: {
    fontSize: 24,
    color: '#CCC',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 11,
    color: '#666',
  },
  payButton: {
    flex: 1,
    alignItems: 'center',
    marginTop: -30,
  },
  payButtonGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E88E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  payQRIcon: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 20,
    height: 20,
    marginBottom: 4,
  },
  payQRSquare: {
    width: 8,
    height: 8,
    backgroundColor: '#FFFFFF',
    margin: 1,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default DanaHomeScreen;