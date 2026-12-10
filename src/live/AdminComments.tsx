// 실제 서비스(dihabooks.com) 화면을 옮긴 것이다. 구조와 문구는 운영 화면과 같고,
// 회원·주문·매출 같은 데이터는 지어낸 견본으로 바꿨다.

const AdminComments = () => (
  <>
<input aria-label="댓글 내용 또는 게시물 ID 검색" className="min-h-9 w-full max-w-sm rounded-lg border border-border bg-background px-3 text-sm" placeholder="댓글 내용 또는 게시물 ID 검색" type="search" defaultValue="" /><div><h1 className="text-2xl font-bold">커뮤니티 댓글 관리</h1><p className="mt-2 text-sm text-muted-foreground">실제 회원이 작성한 댓글을 확인하고 공개 상태를 관리합니다. 전체 0건</p><p className="mt-6 text-sm text-muted-foreground">등록된 데이터가 없습니다.</p></div>
  </>
);

export default AdminComments;
