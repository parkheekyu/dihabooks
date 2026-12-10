// 실제 서비스(dihabooks.com) 화면을 옮긴 것이다. 구조와 문구는 운영 화면과 같고,
// 회원·주문·매출 같은 데이터는 지어낸 견본으로 바꿨다.

const AdminSettings = () => (
  <>
<div><h1 className="text-2xl font-bold">플랫폼 설정</h1><p className="mt-2 text-sm text-zinc-500">토스페이먼츠 결제와 플랫폼 수수료·정산 기준을 관리합니다.</p><section className="mt-8 rounded-xl border border-border-subtle bg-card p-6"><h2 className="font-semibold">결제 제공자</h2><p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">결제 제공자는{" "}<strong>토스페이먼츠</strong>로 고정되어 있습니다.</p></section><section className="mt-8 rounded-xl border border-border-subtle bg-card p-6"><h2 className="font-semibold">정산 정책</h2><p className="mt-2 text-sm text-zinc-500">강사 정산 시 적용되는 플랫폼 수수료율과 최소 신청 금액입니다.</p><div className="mt-4 flex flex-wrap gap-6"><label className="text-sm"><span className="text-zinc-500">플랫폼 수수료 (%)</span><input className="mt-1 block w-32 rounded-lg border border-border-subtle bg-background px-3 py-2 text-sm disabled:opacity-60" type="number" defaultValue="30" /></label><label className="text-sm"><span className="text-zinc-500">최소 정산 신청액 (원)</span><input className="mt-1 block w-40 rounded-lg border border-border-subtle bg-background px-3 py-2 text-sm disabled:opacity-60" type="number" defaultValue="50000" /></label></div><button className="bg-primary mt-4 rounded-full px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" type="button">정산 정책 저장</button></section></div>
  </>
);

export default AdminSettings;
