# Reisian integrated development history

## Evidence
- [E01](https://github.com/hslcrb/reisian/blob/699f6b878674022e1fff1b21fd36f1bc24a6af0b/docs/agent-brain/2026-10-24-delivery.md)
- [E02](https://github.com/hslcrb/reisian/blob/699f6b878674022e1fff1b21fd36f1bc24a6af0b/src/editor/Canvas.tsx#L38-L160)
- [E03](https://github.com/hslcrb/reisian/blob/699f6b878674022e1fff1b21fd36f1bc24a6af0b/src/editor/Inspector.tsx#L250-L300)
- [E04](https://github.com/hslcrb/reisian/blob/699f6b878674022e1fff1b21fd36f1bc24a6af0b/src/core/export.ts#L1-L24)
- [E05](https://github.com/hslcrb/reisian/blob/699f6b878674022e1fff1b21fd36f1bc24a6af0b/src/core/audit.ts#L16-L141)
- [E06](https://github.com/hslcrb/reisian/blob/699f6b878674022e1fff1b21fd36f1bc24a6af0b/src/core/render.ts#L107-L146)
- [E07](https://github.com/hslcrb/reisian/commit/b1cf660be1869beaed496b13cb9d6364fa854221)

## ko
### E01 제품의 출발과 통합
2026-10-24, Reisian은 코드를 쓰는 편집기 대신 캔버스와 속성 제어로 웹사이트를 만드는 로컬 우선 알파로 통합되었다. 고정 main의 커밋 목록에는 80개 커밋이 반환되었으며, 브랜드·데스크톱·엔진·편집기 작업이 병합된 PR 1~7의 이력이 남아 있다. 목록과 당시 인계 기록은 확인했으나 모든 부모별 변경 내용과 기여 주체를 전수 검증하지 않았다.

### E02 화면을 직접 조작하는 편집기
Canvas는 프로젝트를 120ms 뒤 갱신하여 공통 renderPageDocument를 sandbox="allow-scripts" iframe의 srcDoc으로 렌더링한다. 데스크톱·태블릿·모바일 기준 너비는 1200, 768, 390이다. 메시지 발신 창을 검사하고 canvasEdits의 허용된 텍스트 필드와 길이 검사를 거쳐 모델을 변경한다. 직접 선택·텍스트 수정과 즉각적인 피드백을 연결하려는 설계이며, 사용성 실험으로 효과를 입증한 것은 아니다.

### E03 자유로운 조작과 제약 있는 레이아웃
Inspector는 여백·정렬·1~3열 및 모션 프리셋을 제공한다. Sidebar의 드래그 순서 변경과 위·아래 이동 버튼은 같은 moveSection을 호출한다. 절대 좌표를 모두 노출하기보다 제한된 섹션 모델로 구조화된 선택지를 제공한다. 키보드 대안은 관찰한 코드의 특징이지만 모든 작업을 키보드로 완수할 수 있다는 검증은 아니다.

### E04 미리보기와 독립 사이트 내보내기
createExportBundle은 프로젝트를 재검증하고 파일명 충돌을 거부하며 페이지별 HTML과 styles.css, runtime.js를 반환한다. App은 저장·내보내기 전에 canvas의 flushProject를 기다리며 editor/files는 네이티브 브리지 또는 JSZip으로 내보낸다. 렌더러 공유는 결과 차이를 줄이는 아키텍처지만, 편집기 UI와 배포 사이트가 픽셀 단위로 동일하다는 뜻은 아니다.

### E05 HCI 판단과 접근성 경계
auditProject는 제목, 대체 텍스트, 링크, 단색 대비, 모션을 검사한다. 일반 텍스트 4.5:1 대비를 권고하며 이미지 위 텍스트와 상호작용 상태는 수동 점검 대상으로 남긴다. 접근성 검사는 사용자에게 구체적 피드백을 주는 장치이지 WCAG 적합 인증이 아니다. 실제 사용자 연구와 지원 기술 시험은 이번 조사에서 수행하지 않았다.

### E06 공유 렌더러와 보호
renderPageDocument는 숨겨진 섹션을 제외하고 첫 표시 제목을 h1으로 배치하며, 제목이 없으면 숨겨진 h1을 넣는다. 텍스트를 이스케이프하고 링크·이미지를 검증하며, CSP로 연결 요청을 제한한다. editor·preview·export 모드의 공통 구조와 별도 자원 로딩을 확인했다. 전체 보안 감사나 실제 외부 배포 검증은 아니다.

### E07 실패로부터 설계 개선
커밋 b1cf660의 메시지는 저장 시 마지막 편집 유실과 단축키 누락을 다룬다. 현재 Canvas의 요청 ID, 2500ms 타임아웃, 응답 검증과 App의 저장 전 flush는 이 문제와 관련된 구현 증거다. 당시 인계 문서의 성공 기록은 현재 재시험과 구별한다. 다음 단계는 모든 부모별 diff, 실제 이미지·브라우저·Electron 시험 및 사용자 과업 검증이다.

## en
### E01 Origins and integration
On 2026-10-24, Reisian was integrated as a local-first alpha for authoring websites through a canvas and property controls rather than a code editor. The fixed main commit listing returned 80 commits, with PRs 1–7 recording the integration of brand, desktop, engine and editor work. The listing and historical delivery report were inspected; not every parent diff or contributor attribution was verified.

### E02 Direct manipulation on the canvas
Canvas updates the project after 120ms and renders the shared renderPageDocument into a sandbox="allow-scripts" iframe srcDoc. Desktop, tablet and mobile reference widths are 1200, 768 and 390. It checks the sending window and applies model changes through the allowed text fields and length checks in canvasEdits. This design connects direct selection and text editing to feedback; no usability experiment established its effect.

### E03 Manipulation within layout constraints
Inspector exposes spacing, alignment, 1–3 columns and motion presets. Sidebar dragging and up/down buttons call the same moveSection operation. The constrained section model offers structured choices rather than arbitrary absolute coordinates. A keyboard alternative is present in the inspected code, not proof that every task is keyboard-completable.

### E04 Preview and standalone export
createExportBundle revalidates the project, rejects filename collisions and emits per-page HTML, styles.css and runtime.js. App awaits canvas flushProject before save/export; editor/files exports through a native bridge or JSZip. Sharing a renderer reduces architectural divergence, but does not establish pixel equality between editor UI and a published site.

### E05 HCI reasoning and accessibility boundaries
auditProject checks headings, alternative text, links, solid-color contrast and motion. It recommends 4.5:1 contrast for normal text and leaves text over images and interactive states for manual inspection. The audit gives actionable feedback; it is not WCAG certification. No actual user research or assistive-technology tests were conducted in this investigation.

### E06 Shared rendering and protection
renderPageDocument excludes hidden sections, assigns the first visible heading h1, and supplies a visually hidden h1 when necessary. It escapes text, validates links and images, and limits connection requests through CSP. The shared editor, preview and export structure and different resource loading were inspected. This is not a complete security audit or a verified external deployment.

### E07 Learning from failures
Commit b1cf660 describes lost final edits on save and missing shortcuts. The current Canvas request IDs, 2500ms timeout and response validation, and App flush before save are related implementation evidence. Historical delivery successes are distinct from a current rerun. Remaining work includes every parent diff, actual image, browser and Electron tests, and user-task evaluation.

## ja
### E01 製品の出発と統合
2026-10-24、Reisian はコードエディターではなくキャンバスと属性操作でウェブサイトを制作するローカル優先のアルファ版として統合された。固定した main のコミット一覧は80件を返し、PR 1〜7にはブランド、デスクトップ、エンジン、編集機能の統合履歴が残る。一覧と当時の引き継ぎ文書を確認したが、全親コミットの差分や貢献者の帰属は未検証である。

### E02 キャンバスの直接操作
Canvas は120ms後にプロジェクトを更新し、共通の renderPageDocument を sandbox="allow-scripts" の iframe srcDoc に描画する。デスクトップ、タブレット、モバイルの基準幅は1200、768、390である。送信元のウィンドウを確認し、canvasEdits の許可済みテキスト項目と長さの検査を通してモデルを変更する。直接選択と文字編集をフィードバックにつなげる設計だが、使用性実験で効果を立証したわけではない。

### E03 制約のあるレイアウトと操作
Inspector は余白、配置、1〜3列、モーションのプリセットを提供する。Sidebar のドラッグによる並べ替えと上下ボタンは同じ moveSection を呼ぶ。任意の絶対座標ではなく、制約されたセクションモデルで構造化した選択肢を提供する。キーボードによる代替操作は確認したコードの特徴であり、全作業をキーボードで完了できる証明ではない。

### E04 プレビューと独立サイトの書き出し
createExportBundle はプロジェクトを再検証し、ファイル名の衝突を拒否し、ページごとの HTML、styles.css、runtime.js を返す。App は保存・書き出しの前にキャンバスの flushProject を待ち、editor/files はネイティブブリッジまたは JSZip で書き出す。描画処理の共有は構造上の差を減らすが、編集画面と公開サイトの画素単位の一致を証明しない。

### E05 HCI の判断とアクセシビリティの限界
auditProject は見出し、代替テキスト、リンク、単色のコントラスト、モーションを検査する。通常の文字に4.5:1のコントラストを推奨し、画像上の文字や操作状態は手動検査の対象とする。具体的なフィードバックを提供する検査であり、WCAG 適合認証ではない。今回の調査では利用者研究や支援技術の試験を行っていない。

### E06 共通描画と保護
renderPageDocument は非表示のセクションを除外し、最初に表示される見出しを h1 とし、必要なら視覚的に隠された h1 を補う。文字をエスケープし、リンクと画像を検証し、CSP で接続要求を制限する。編集、プレビュー、書き出しの共通構造と異なる資源の読み込みを確認した。全面的なセキュリティ監査や外部公開の検証ではない。

### E07 失敗からの設計改善
コミット b1cf660 のメッセージは保存時の最後の編集の消失とショートカットの欠落を扱う。現在の Canvas の要求 ID、2500ms のタイムアウト、応答の検証、および App の保存前 flush は関連する実装の証拠である。当時の引き継ぎ文書の成功記録と今回の再試験を区別する。全親差分、実画像、ブラウザー、Electron の試験、利用者タスクの評価が残る。
