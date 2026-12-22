import React from "react";
import BusinessIndustryNav from "@/components/services/BusinessIndustryNav";
import {
  BusinessTaxCtaBanner,
  BusinessTaxPricingBanner
} from "@/components/services/CommonBusinessTaxSection";
import { ShieldCheckIcon } from "@/components/ui/icons";

export const metadata = {
  title: "호스텔 · 숙박업 세무 | 사업자 세무",
  description: "태윤세무회계 호스텔·게스트하우스·호텔·펜션·공유숙박 특화 세무 서비스. 국내·해외 OTA 플랫폼 매출 정밀 대사, 리모델링·객실 비품 부가세 조기환급, 관광숙박업 창업감면, 인건비 및 현금영수증 관리."
};

export default function LodgingTaxPage() {
  return (
    <div className="bg-white">
      {/* 서브 배너 */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-slate-950 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-3xl space-y-4">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-wider">
              BUSINESS TAX · HOSTEL &amp; LODGING
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              호스텔 · 숙박업 <br />
              <span className="text-blue-400">업종 특화 세무 관리</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              호스텔·게스트하우스·부티크호텔·펜션·공유숙박업은 국내외 OTA 예약 플랫폼 정산 구조가 복잡하고 초기 시설투자 비중이 높습니다. 플랫폼 총매출 대사부터 리모델링 부가세 조기환급, 운영 경비 최적화까지 숙박업에 특화된 실전 절세를 지원합니다.
            </p>
          </div>
        </div>
      </section>

      <BusinessIndustryNav currentId="lodging-tax" />

      {/* 본문 콘텐츠 */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {/* 상단 핵심 포인트 강조 박스 */}
          <div className="p-6 sm:p-8 rounded-3xl bg-blue-50/70 border border-blue-200/80 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-base sm:text-lg font-extrabold text-blue-900 tracking-tight">
              <ShieldCheckIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700 shrink-0" />
              <span>호스텔 · 숙박업에서 특별히 중요한 세무 핵심</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 text-slate-800">
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-blue-100 shadow-xs space-y-2">
                <div className="text-base sm:text-lg font-extrabold text-blue-950 leading-snug">
                  01. 국내 · 해외 OTA 매출 정밀 대사
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  야놀자·여기어때·네이버예약과 에어비앤비·아고다·부킹닷컴 등 해외 플랫폼의 수수료 차감 전 총매출 누락과 이중 신고를 방지합니다.
                </p>
              </div>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-blue-100 shadow-xs space-y-2">
                <div className="text-base sm:text-lg font-extrabold text-blue-950 leading-snug">
                  02. 리모델링 · 객실 설비 부가세 조기환급
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  신규 개업 및 객실 리모델링 공사비, 침구·가구·가전·무인 키오스크 구입비에 대한 부가가치세 조기환급으로 초기 자금을 확보합니다.
                </p>
              </div>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-blue-100 shadow-xs space-y-2">
                <div className="text-base sm:text-lg font-extrabold text-blue-950 leading-snug">
                  03. 현금영수증 · 청소용역 · 유형별 감면
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  숙박업 현금영수증 의무발행 리스크 점검, 프론트·객실 청소 인건비 경비화 및 관광숙박업(호스텔업 등) 창업세액감면을 검토합니다.
                </p>
              </div>
            </div>
          </div>

          {/* 비용안내 바로가기 */}
          <BusinessTaxPricingBanner />

          {/* 파트 1: OTA 플랫폼 매출 정산 및 부가가치세 절세 */}
          <div className="space-y-8">
            <div className="space-y-2 border-b border-slate-200 pb-4">
              <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">
                SPECIALTY 01. OTA REVENUE &amp; VAT MANAGEMENT
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                OTA 플랫폼 매출 정산 및 부가가치세 절세
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                다수의 예약 채널과 해외 외화 정산이 섞여 있는 숙박업의 매출 구조를 정확히 검증하고, 시설투자 부가세 환급을 놓치지 않습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="font-bold text-lg text-slate-900">
                  국내 · 해외 숙박 플랫폼(OTA) 총매출 검증
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  야놀자·여기어때·네이버예약부터 에어비앤비·아고다·부킹닷컴·트립닷컴 등 해외 OTA 정산 시 수수료 차감 후 입금액이 아닌 총숙박요금 기준으로 매출을 정확히 집계하고, 해외 플랫폼 수수료의 경비 처리를 누락 없이 반영합니다.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="font-bold text-lg text-slate-900">
                  객실 리모델링 · 비품 부가세 조기환급
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  호스텔·게스트하우스·모텔·펜션 창업 또는 리모델링 시 발생하는 인테리어 공사비, 침대·매트리스·냉난방기·무인 키오스크 구입비 등의 세금계산서를 검토하여 부가가치세 조기환급으로 초기 운영자금 부담을 덜어드립니다.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="font-bold text-lg text-slate-900">
                  일반 · 간이과세 선택 및 현금영수증 관리
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  초기 시설투자 규모와 예상 매출에 맞춰 일반과세자(부가세 환급)와 간이과세자 중 유리한 유형을 사전 시뮬레이션하며, 숙박업 건당 10만 원 이상 현금·계좌이체 결제에 대한 현금영수증 의무발행 기준을 철저히 안내합니다.
                </p>
              </div>
            </div>
          </div>

          {/* 파트 2: 인건비 · 인허가 유형별 세무 · 운영경비 관리 */}
          <div className="space-y-8">
            <div className="space-y-2 border-b border-slate-200 pb-4">
              <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">
                SPECIALTY 02. OPERATIONS, PAYROLL &amp; TAX STRATEGY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                숙박 인건비 · 유형별 감면 · 운영경비 관리
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                호스텔·민박·호텔 등 인허가 유형별 세무 요건부터 객실 정비 인건비, 세탁·공과금 등 숙박업 고유의 비용 구조를 체계적으로 관리합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
                <h3 className="font-bold text-lg text-blue-950">
                  프론트 직원 · 청소 용역 · 일용직 인건비
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  상시 프론트·매니저 직원의 4대보험 및 원천세 신고는 물론, 성수기·주말 객실 청소 아르바이트·일용근로자 급여와 외주 하우스키핑 용역비의 적격증빙·지급명세서를 기한 내 처리하여 경비 인정과 가산세 예방을 동시에 챙깁니다.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
                <h3 className="font-bold text-lg text-blue-950">
                  호스텔업 · 공유숙박 유형별 세무 및 감면 검토
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  관광진흥법상 관광숙박업(호스텔업·관광호텔업 등), 일반·생활숙박업, 외국인관광도시민박업·농어촌민박업 등 인허가 형태별 세무 기준을 구분하고, 관광숙박업 해당 시 창업중소기업 세액감면 요건을 면밀히 검토합니다.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
                <h3 className="font-bold text-lg text-blue-950">
                  린넨 세탁 · 공과금 · 건물 감가상각 최적화
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  건물 임차료, 전기·수도·가스요금, 침구 세탁비, 객실 어메니티·소모품, 조식 식자재 매입, 대출이자 및 시설 감가상각비를 빠짐없이 반영하고, 추후 숙박시설 양도·영업권(권리금) 매각 시 세무 리스크까지 사전에 대비합니다.
                </p>
              </div>
            </div>
          </div>

          {/* 하단 문의 배너 */}
          <BusinessTaxCtaBanner
            ctaBadge="HOSTEL & LODGING CONSULTATION"
            ctaTitle="호스텔 · 숙박업 세무기장 및 절세 문의"
            ctaDescription="국내·해외 OTA 플랫폼 매출 대사, 객실 리모델링 부가세 조기환급, 관광숙박업 감면 및 세무기장 문의를 남겨주시면 신속히 안내해 드립니다."
          />
        </div>
      </section>
    </div>
  );
}
