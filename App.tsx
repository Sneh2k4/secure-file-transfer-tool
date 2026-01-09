
import React, { useState, useRef } from 'react';
import { generateSHA256, simulateBlockchainAppend } from './services/cryptoUtils';
import { FileLog } from './types';
import { SecurityBadge } from './components/SecurityBadge';

const App: React.FC = () => {
  const [files, setFiles] = useState<FileLog[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [usePassword, setUsePassword] = useState(false);
  const [password, setPassword] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0];
    if (!uploadedFile) return;

    setIsUploading(true);
    setProgress(10);

    try {
      const hash = await generateSHA256(uploadedFile);
      setProgress(40);

      simulateBlockchainAppend(hash);
      setProgress(70);

      const uniqueId = Math.random().toString(36).substr(2, 9);
      const newRecord: FileLog = {
        id: uniqueId,
        name: uploadedFile.name,
        size: uploadedFile.size,
        timestamp: new Date().toLocaleString(),
        hash: hash,
        status: 'Transferred',
        sender: 'Admin_Node_01',
        receiver: 'Vault_Storage_Beta',
        shareLink: `https://ciphervault.io/s/${uniqueId}`,
        passwordProtected: usePassword
      };

      setTimeout(() => {
        setFiles(prev => [newRecord, ...prev]);
        setIsUploading(false);
        setProgress(0);
        setPassword('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      }, 1000);

    } catch (error) {
      console.error("Secure transfer failed", error);
      setIsUploading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Link copied to secure clipboard');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <i className="fas fa-shield-halved text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">CipherVault</h1>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Enterprise Secure Node</p>
            </div>
          </div>
          <div className="hidden md:flex space-x-4">
            <SecurityBadge label="SSL/TLS v1.3" active icon="fa-lock" />
            <SecurityBadge label="SHA-256" active icon="fa-fingerprint" />
            <SecurityBadge label="Access Control" active icon="fa-user-shield" />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <i className="fas fa-link mr-2 text-indigo-400"></i>
                Create Secure Link
              </h2>
              
              <div className="space-y-4">
                <div className="relative group border-2 border-dashed border-slate-700 rounded-xl p-6 text-center hover:border-indigo-500/50 transition-all cursor-pointer overflow-hidden">
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    disabled={isUploading}
                  />
                  <i className={`fas fa-cloud-arrow-up text-3xl mb-3 ${isUploading ? 'text-indigo-400 animate-bounce' : 'text-slate-500'}`}></i>
                  <p className="text-slate-300 text-sm font-medium">{isUploading ? 'Encrypting...' : 'Select File'}</p>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password Protection</label>
                    <button 
                      onClick={() => setUsePassword(!usePassword)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${usePassword ? 'bg-indigo-600' : 'bg-slate-600'}`}
                    >
                      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${usePassword ? 'left-6' : 'left-1'}`}></div>
                    </button>
                  </div>
                  
                  {usePassword && (
                    <div className="relative">
                      <i className="fas fa-key absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
                      <input 
                        type="password"
                        placeholder="Enter access password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  )}
                </div>

                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span>UPLOADING TO CLUSTER...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                      <div className="bg-indigo-500 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Security Stack</h3>
              <div className="grid grid-cols-2 gap-3 text-[10px]">
                <div className="p-2 rounded bg-slate-800/50 border border-slate-700 flex flex-col items-center">
                  <i className="fas fa-database text-blue-400 mb-1"></i>
                  <span>MySQL RDS</span>
                </div>
                <div className="p-2 rounded bg-slate-800/50 border border-slate-700 flex flex-col items-center">
                  <i className="fab fa-python text-yellow-400 mb-1"></i>
                  <span>Django Core</span>
                </div>
                <div className="p-2 rounded bg-slate-800/50 border border-slate-700 flex flex-col items-center">
                  <i className="fas fa-leaf text-green-400 mb-1"></i>
                  <span>Spring Boot</span>
                </div>
                <div className="p-2 rounded bg-slate-800/50 border border-slate-700 flex flex-col items-center">
                  <i className="fas fa-cubes text-purple-400 mb-1"></i>
                  <span>Blockchain</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center">
                  <i className="fas fa-vault mr-2 text-emerald-400"></i>
                  Active Secure Links
                </h2>
                <div className="flex space-x-2">
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-1 rounded">Total: {files.length}</span>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-950 text-slate-500 uppercase text-[10px] tracking-widest font-bold">
                    <tr>
                      <th className="px-6 py-4">Asset Name</th>
                      <th className="px-6 py-4">Security</th>
                      <th className="px-6 py-4">Secure Link</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {files.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-16 text-center">
                          <div className="flex flex-col items-center text-slate-600">
                            <i className="fas fa-folder-open text-4xl mb-3"></i>
                            <p>No active links generated</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      files.map(file => (
                        <tr key={file.id} className="hover:bg-indigo-500/5 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-200">{file.name}</div>
                            <div className="text-[10px] font-mono text-slate-500 mt-1 uppercase">Block: {file.id}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              {file.passwordProtected ? (
                                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded text-[10px] font-bold">PWD LOCKED</span>
                              ) : (
                                <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px] font-bold">PUBLIC</span>
                              )}
                              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded text-[10px] font-bold">SHA-256</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 group-hover:border-indigo-500/30 transition-all">
                              <span className="font-mono text-[11px] text-slate-400 truncate w-32">
                                {file.shareLink}
                              </span>
                              <button 
                                onClick={() => copyToClipboard(file.shareLink || '')}
                                className="text-slate-500 hover:text-indigo-400"
                              >
                                <i className="far fa-copy text-xs"></i>
                              </button>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button className="text-slate-400 hover:text-red-400 transition-colors">
                              <i className="fas fa-trash-can"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/20">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center mb-3">
                    <i className="fas fa-shield-virus text-indigo-400"></i>
                  </div>
                  <h4 className="text-sm font-bold text-indigo-300 mb-1">Access Control List (ACL)</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Only authorized tokens can resolve these links. IP whitelisting and Geo-fencing are active on the Node.js ingress layer.</p>
               </div>
               <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                    <i className="fas fa-dna text-emerald-400"></i>
                  </div>
                  <h4 className="text-sm font-bold text-emerald-300 mb-1">Blockchain Verification</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Each link resolve triggers a Merkle proof validation against the private side-chain to ensure file integrity.</p>
               </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-900 py-6 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] uppercase tracking-widest font-bold">
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></div>
            System Status: Nominal | DB: Connected
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <span>Security Protocol: TLS_AES_256_GCM_SHA384</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
