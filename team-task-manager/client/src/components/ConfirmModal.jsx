import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { AlertTriangle, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = "Confirm Action", type = "danger" }) => {
    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-[200]" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-6">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-400"
                            enterFrom="opacity-0 scale-90"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-90"
                        >
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-[40px] bg-white p-10 text-center shadow-2xl transition-all border border-white/20">
                                <div className={`w-20 h-20 ${type === 'danger' ? 'bg-red-50 text-red-500' : 'bg-primary/10 text-primary'} rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-inner`}>
                                    {type === 'danger' ? <ShieldAlert size={36} /> : <CheckCircle2 size={36} />}
                                </div>
                                
                                <Dialog.Title as="h3" className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
                                    {title}
                                </Dialog.Title>
                                <p className="text-slate-500 font-medium leading-relaxed mb-10">
                                    {message}
                                </p>

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        className="flex-1 btn-premium bg-slate-50 text-slate-600 border-2 border-slate-100 hover:bg-slate-100"
                                        onClick={onClose}
                                    >
                                        Abort
                                    </button>
                                    <button
                                        type="button"
                                        className={`flex-1 btn-premium text-white shadow-lg ${
                                            type === 'danger' 
                                                ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20' 
                                                : 'bg-primary hover:bg-primary-dark shadow-primary/20'
                                        }`}
                                        onClick={() => {
                                            onConfirm();
                                            onClose();
                                        }}
                                    >
                                        {confirmText}
                                    </button>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default ConfirmModal;
