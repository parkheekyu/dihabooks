// 실제 서비스(dihabooks.com) 화면을 옮긴 것이다. 구조와 문구는 운영 화면과 같고,
// 회원·주문·매출 같은 데이터는 지어낸 견본으로 바꿨다.

const AdminStatsTraffic = () => (
  <>
<h1 className="text-2xl font-bold">페이지를 불러오지 못했습니다</h1><p className="mt-3 text-sm text-muted-foreground">저장된 데이터를 임의 값으로 대신 표시하지 않았습니다. 잠시 후 다시 시도해 주세요.</p><button className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white" type="button">다시 시도</button>
  </>
);

export default AdminStatsTraffic;
