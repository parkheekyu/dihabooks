import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AccountProfileView from "@/live/AccountProfile";

/** 내 정보(/account/profile). 본문은 실제 서비스 화면을 옮긴 것이고 값은 견본이다. */
const AccountProfile = () => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="live-static container flex-1 px-4 py-4 tablet:py-8">
      <AccountProfileView />
    </main>
    <Footer />
  </div>
);

export default AccountProfile;
