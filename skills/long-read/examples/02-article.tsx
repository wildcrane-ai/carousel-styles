import React from 'react';
import {
  PaperPage,
  CornerTag,
  Headline,
  Prose,
  BulletList,
  BrandFooter,
  CANVAS,
  GRID,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function ArticleExample() {
  return (
    <PaperPage width={1080} height={1440} paper="grey" lang="zh">
      <div
        style={{
          padding: `${GRID.padTop3x4}px ${GRID.padX}px ${GRID.footerReserve3x4}px`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div>
          <CornerTag label="深度" lang="zh" />
        </div>
        <Headline variant="article" lang="zh" style={{ marginTop: 54 }}>
          当所有内容都变成信息流，公共图书馆反而成了最稀缺的慢空间
        </Headline>
        <div style={{ marginTop: 38, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Prose lang="zh">
            过去十年里，许多城市把阅读空间搬进了手机屏幕，但实际调研显示，线下公共图书馆的周末到访率反而持续回升。真正吸引人们走进去的，往往不是藏书量本身，而是<strong>无需消费即可停留的公共秩序</strong>。
          </Prose>
          <BulletList
            lang="zh"
            items={[
              <>
                <strong>零门槛停留：</strong>没有点单压力，也没有算法推送的倒计时。
              </>,
              <>
                <strong>跨代际共存：</strong>备考学生、退休老人与远程工作者共享同一张长桌。
              </>,
              <>
                <strong>可验证的长期档案：</strong>纸质地方志与缩微胶片不会因为平台关停而消失。
              </>,
            ]}
          />
        </div>
      </div>
      <BrandFooter
        brand="城市札记"
        source="FIELD NOTES · PUBLIC INFRASTRUCTURE REVIEW"
        lang="zh"
        bottom={GRID.padBottom3x4}
      />
    </PaperPage>
  );
}
