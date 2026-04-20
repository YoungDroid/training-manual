/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Excalidraw, MainMenu } from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';
import { HelpCircle, X } from 'lucide-react';

export default function App() {
  const [showHelp, setShowHelp] = useState(true);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#FAF9F6] text-[#433F3E] flex flex-col font-sans" style={{ backgroundImage: 'radial-gradient(#E8E4DE 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      <div className="relative flex-1 w-full h-full">
        {/*
          Excalidraw canvas component.
        */}
        <Excalidraw 
          theme="light" 
          langCode="zh-CN"
        >
          <MainMenu>
            <MainMenu.DefaultItems.LoadScene />
            <MainMenu.DefaultItems.SaveToActiveFile />
            <MainMenu.DefaultItems.Export />
            <MainMenu.DefaultItems.SaveAsImage />
            <MainMenu.DefaultItems.Help />
            <MainMenu.DefaultItems.ClearCanvas />
            <MainMenu.Separator />
            <MainMenu.DefaultItems.ChangeCanvasBackground />
          </MainMenu>
        </Excalidraw>
        
        {/* Help Overlay Toggle */}
        <button
          onClick={() => setShowHelp(true)}
          className="absolute bottom-[70px] left-4 z-[999] bg-[#FDFCFB] p-2.5 rounded-xl border-2 border-[#5A5A40] shadow-[8px_8px_0px_rgba(90,90,64,0.1)] hover:bg-[#F5F2ED] transition-transform active:scale-95"
          title="使用说明"
        >
          <HelpCircle size={24} className="text-[#5A5A40]" />
        </button>

        {/* Help Modal */}
        {showHelp && (
          <div className="absolute inset-0 z-[1000] flex items-center justify-center bg-stone-900/30 backdrop-blur-sm p-4">
            <div className="bg-[#FDFCFB] rounded-2xl shadow-[8px_8px_0px_rgba(90,90,64,0.1)] w-full max-w-lg overflow-hidden relative animate-in fade-in zoom-in duration-200 border-2 border-[#5A5A40]">
              <button 
                onClick={() => setShowHelp(false)}
                className="absolute top-4 right-4 text-[#8E8A82] hover:text-[#2D2A28] bg-[#F5F2ED] hover:bg-[#E8E4DE] rounded-lg p-1.5 transition-colors border-none"
                title="关闭"
              >
                <X size={20} />
              </button>
              
              <div className="p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center shadow-inner">
                    <span className="text-white font-serif italic text-xl font-bold">M</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif italic text-[#2D2A28] font-bold leading-tight">快速使用手册生成器</h2>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mt-1">简单拖拽，生成极具手绘感的精美培训流图</p>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#5A5A40] font-bold shrink-0 shadow-sm border-2 border-[#5A5A40] font-sans">1</div>
                    <div className="pt-1">
                      <h3 className="font-serif italic text-[#2D2A28] text-lg font-bold">拖入您的截图</h3>
                      <p className="text-[#8E8A82] mt-1 leading-relaxed text-sm">直接将需要的说明图片、应用截图从电脑拖拽到这块无限画板中。任意旋转、缩放或裁剪它们。</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#5A5A40] font-bold shrink-0 shadow-sm border-2 border-[#5A5A40] font-sans">2</div>
                    <div className="pt-1">
                      <h3 className="font-serif italic text-[#2D2A28] text-lg font-bold">手绘风标注</h3>
                      <p className="text-[#8E8A82] mt-1 leading-relaxed text-sm">在底部工具栏选择 <strong className="text-[#5A5A40] font-semibold">箭头(A)</strong>、<strong className="text-[#5A5A40] font-semibold">画笔(D)</strong> 或 <strong className="text-[#5A5A40] font-semibold">文本(T)</strong>，系统自带的高级手绘算法会让你的标注看起来既专业又随性自然。</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#5A5A40] font-bold shrink-0 shadow-sm border-2 border-[#5A5A40] font-sans">3</div>
                    <div className="pt-1">
                      <h3 className="font-serif italic text-[#2D2A28] text-lg font-bold">自由排版</h3>
                      <p className="text-[#8E8A82] mt-1 leading-relaxed text-sm">像在桌面上整理卡片一样调整各元素的层级和位置。框选一组元素后可快捷打包或对齐。</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#5A5A40] font-bold shrink-0 shadow-sm border-2 border-[#5A5A40] font-sans">4</div>
                    <div className="pt-1">
                      <h3 className="font-serif italic text-[#2D2A28] text-lg font-bold">一键导出大图</h3>
                      <p className="text-[#8E8A82] mt-1 leading-relaxed text-sm">全部排版好后，快捷键 <kbd className="bg-white px-1.5 py-0.5 rounded border border-[#E8E4DE] text-xs font-mono text-[#5A5A40]">Ctrl/Cmd + A</kbd> 全选内容，右键点击选择 <strong className="text-[#5A5A40] font-semibold">"Export as PNG"</strong>，即可生成高清长图手册。</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-5 border-t border-[#E8E4DE] flex justify-end">
                  <button 
                    onClick={() => setShowHelp(false)}
                    className="w-full sm:w-auto bg-[#5A5A40] text-white font-medium py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
                  >
                    开始创作
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
