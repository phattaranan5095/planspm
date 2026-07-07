#!/bin/bash
cat << 'INNER_EOF' > replacement.txt
                <div className="flex items-center gap-2 mb-10 group/policyTitle">
                  <div className="h-6 w-1.5 bg-[#fea619] rounded-full"></div>
                  <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{tabPlanningTitle}</span>
                    {isLoggedIn && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                        className="opacity-0 group-hover/policyTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                        title="แก้ไขหัวข้อนโยบายและแผน"
                      >
                        <Edit3 size={13} />
                      </button>
                    )}
                  </h3>
                </div>

                {/* 3 Columns Grid exactly as shown in screenshot */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Category Block 1: Educational Policy */}
                  <div className="bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow flex flex-col justify-between min-h-[380px]">
                    <div>
                      {/* Round Header Icon Container (Blue) */}
                      <div className="h-12 w-12 rounded-xl bg-[#00668a]/10 border border-[#00668a]/20 flex items-center justify-center text-[#00668a] mb-4 shadow-sm">
                        <Award size={22} className="stroke-[2.2]" />
                      </div>
                      
                      <h4 className="text-base font-display font-bold text-slate-900">Educational Policy</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1">
                        Regional directives and national alignment documents.
                      </p>

                      {/* Document List */}
                      <div className="mt-6 flex flex-col gap-3">
                        {documents.filter(d => d.category === 'policy').map((doc) => (
                          <div 
                            key={doc.id}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition group cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="text-[#00668a] shrink-0" size={16} />
                              <span className="text-xs font-semibold text-slate-700 leading-tight group-hover:text-[#00668a] transition">{doc.title}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-slate-400 hover:text-[#00668a] hover:bg-[#00668a]/10 p-1.5 rounded-lg transition"
                                title="ดาวน์โหลดเอกสาร"
                              >
                                <Download size={14} />
                              </button>
                              {isLoggedIn && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleDeleteDoc(doc.id, e); }}
                                  className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition"
                                  title="ลบเอกสาร"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <button 
                        onClick={() => { setCurrentTab('planning'); }}
                        className="w-full py-2.5 rounded-xl border border-[#00668a] hover:bg-[#00668a]/5 text-xs font-bold text-[#00668a] transition text-center"
                      >
                        View All
                      </button>
                    </div>
                  </div>

                  {/* Category Block 2: Strategic Plans */}
                  <div className="bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow flex flex-col justify-between min-h-[380px]">
                    <div>
                      {/* Round Header Icon Container (Amber) */}
                      <div className="h-12 w-12 rounded-xl bg-[#855300]/10 border border-[#855300]/20 flex items-center justify-center text-[#855300] mb-4 shadow-sm">
                        <TrendingUp size={22} className="stroke-[2.2]" />
                      </div>
                      
                      <h4 className="text-base font-display font-bold text-slate-900">Strategic Plans</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1">
INNER_EOF
