import React, { useState, useMemo } from 'react';
import { FileText, Download, Check, UploadCloud, Search, Trash2, ArrowUpRight, HelpCircle, FileCheck, RefreshCw } from 'lucide-react';

interface SharedFile {
  id: string;
  name: string;
  size: string;
  type: 'PDF' | 'EXCEL' | 'DOC' | 'CAD';
  date: string;
  downloads: number;
}

export default function SharedFiles() {
  const [files, setFiles] = useState<SharedFile[]>([
    { id: '1', name: '2026年瓦楞彩盒国家抗挤压硬度检验标准.pdf', size: '4.8 MB', type: 'PDF', date: '2026-04-12', downloads: 142 },
    { id: '2', name: '国内自粘不干胶标签卷材分切排刀模具参数手册2.0.xls', size: '2.4 MB', type: 'EXCEL', date: '2026-05-15', downloads: 88 },
    { id: '3', name: '江河涂热胶车间嘉好热熔胶2028JD环保检测合格报告.pdf', size: '1.8 MB', type: 'PDF', date: '2026-05-18', downloads: 65 },
    { id: '4', name: '全自动高速卷筒排刀模切机出厂标准化作业指导书.pdf', size: '3.6 MB', type: 'PDF', date: '2026-05-20', downloads: 104 },
    { id: '5', name: '高精度哑银PET-防静电轮胎粘胶涂层配比及安全操作规范.docx', size: '840 KB', type: 'DOC', date: '2026-05-24', downloads: 37 }
  ]);

  const [keyword, setKeyword] = useState('');
  const [downloadProgress, setDownloadProgress] = useState<Record<string, number>>({});
  const [dragActive, setDragActive] = useState(false);

  // Filter files
  const filteredFiles = useMemo(() => {
    if (!keyword) return files;
    return files.filter(f => f.name.toLowerCase().includes(keyword.toLowerCase()));
  }, [files, keyword]);

  // Simulate file download progress
  const startDownload = (fileId: string, fileName: string) => {
    if (downloadProgress[fileId] !== undefined) return; // already downloading
    
    setDownloadProgress(prev => ({ ...prev, [fileId]: 0 }));
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const curr = prev[fileId] ?? 0;
        if (curr >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // clear download status after 3 seconds
            setDownloadProgress(d => {
              const next = { ...d };
              delete next[fileId];
              return next;
            });
            alert(`【系统模拟通知】: 文件「${fileName}」已被安全下载至本地下载文件夹！`);
          }, 600);
          return { ...prev, [fileId]: 100 };
        }
        return { ...prev, [fileId]: curr + 20 };
      });
    }, 150);
  };

  // Upload simulation
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const addedFile = e.target.files[0];
      const newFile: SharedFile = {
        id: String(Date.now()),
        name: addedFile.name,
        size: (addedFile.size / (1024 * 1024)).toFixed(1) + ' MB',
        type: addedFile.name.endsWith('.xlsx') || addedFile.name.endsWith('.xls') ? 'EXCEL' : 
              addedFile.name.endsWith('.doc') || addedFile.name.endsWith('.docx') ? 'DOC' : 'PDF',
        date: new Date().toISOString().slice(0, 10),
        downloads: 0
      };
      setFiles(prev => [newFile, ...prev]);
    }
  };

  const deleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-[#dee3e8] shadow-xs space-y-6">
      <div className="flex items-center gap-3 border-b border-[#dee3e8] pb-4">
        <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#171c20] font-headline">共享知识文档、标准及出厂环保认证书</h4>
          <p className="text-[11px] text-[#3c4947]">车间内部共享工艺规范书、产品检测资质证书并支持各生产线调阅下载</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: File Explorer list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="键入关键字模糊匹配文档资料..."
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                className="w-full bg-[#eff4f9]/40 border border-[#bbc9c7] rounded-lg px-3 py-1.5 pl-8 text-xs text-[#171c20] outline-none focus:ring-1 focus:ring-[#006a63]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-2" />
            </div>
          </div>

          <div className="divide-y divide-gray-100 border border-[#dee3e8] rounded-xl overflow-hidden">
            {filteredFiles.length > 0 ? (
              filteredFiles.map(file => {
                const progress = downloadProgress[file.id];
                const isDownloading = progress !== undefined;
                return (
                  <div key={file.id} className="p-4 hover:bg-[#f5faff] transition-colors flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[10px] font-extrabold font-mono shrink-0 ${
                        file.type === 'PDF' ? 'bg-red-50 text-red-700 border border-red-200' :
                        file.type === 'EXCEL' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {file.type}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-800 truncate leading-snug">{file.name}</p>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1 font-semibold">
                          <span>{file.size}</span>
                          <span>•</span>
                          <span>上传时间: {file.date}</span>
                          <span>•</span>
                          <span>下载: {file.downloads}次</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress feedback */}
                    <div className="shrink-0 flex items-center gap-3">
                      {isDownloading ? (
                        <div className="flex flex-col items-end w-24">
                          <span className="text-[10px] font-bold text-[#006a63] font-mono mb-1">{progress}% 下载中</span>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-[#006a63] transition-all" style={{ width: `${progress}%` }}></div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => startDownload(file.id, file.name)}
                            className="p-1.5 flex items-center gap-1.5 bg-gray-50 hover:bg-[#006a63] hover:text-white border border-[#bbc9c7] rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                            title="下载至本地"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteFile(file.id)}
                            className="p-1.5 bg-gray-50 hover:bg-rose-50 hover:text-rose-600 border border-transparent hover:border-rose-200 rounded-lg text-xs"
                            title="删除文件"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-12 text-center text-gray-400 text-xs">
                没有找到匹配的共享文件
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Upload box */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-gray-800 uppercase tracking-wider">上传或投递工艺新文件</h5>
          
          <div className="border-2 border-dashed border-[#bbc9c7] hover:border-[#006a63] bg-[#f5faff]/50 rounded-xl p-6 text-center space-y-3 cursor-pointer transition-colors relative">
            <input
              type="file"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
            />
            <div className="w-12 h-12 bg-[#006a63]/10 text-[#006a63] rounded-full flex items-center justify-center mx-auto">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">拖曳文件或点击本处进行上传</p>
              <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                支持 PDF、Excel、Word、CAD 图纸格式最大限制 15MB 内部安全存储。
              </p>
            </div>
          </div>

          <div className="bg-amber-50 rounded-xl p-4 border border-amber-200/50 space-y-2 text-xs">
            <h6 className="font-bold text-amber-950 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-700" />
              共享权限分级说明 (ACL)
            </h6>
            <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
              1. <b>只读文档</b> (带有 [国家标准] 标识) 仅限调阅，不可进行内容物理篡改。<br />
              2. 排刀出厂 Excel 技术参数可以被车间组长在线上传版本覆盖。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
