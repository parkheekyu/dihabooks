// 실제 서비스(dihabooks.com) 화면을 옮긴 것이다. 구조와 문구는 운영 화면과 같고,
// 회원·주문·매출 같은 데이터는 지어낸 견본으로 바꿨다.

const AdminInquiries = () => (
  <>
<div><h1 className="text-2xl font-bold">1:1 문의</h1><p className="mt-2 text-sm text-zinc-500">고객 문의를 확인하고 답변 상태를 관리합니다.</p><div className="mt-6"><input aria-label="문의자 또는 제목 검색" className="min-h-9 w-full max-w-sm rounded-lg border border-border bg-background px-3 text-sm" placeholder="문의자 또는 제목 검색" type="search" defaultValue="" /><div className="mt-4"><p className="text-sm text-muted-foreground">접수된 문의가 없습니다.</p></div></div></div>
  </>
);

export default AdminInquiries;
