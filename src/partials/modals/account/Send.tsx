/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {FC, useEffect, useRef, useState} from 'react'
import {KTIcon, KTSVG, toAbsoluteUrl} from '../../../_metronic/helpers'
import {StepperComponent} from '../../../_metronic/assets/ts/components'
import {notify, sendData, useApp} from "../../../layouts/core/QueryResponseProvider";
import {ListLoading} from "../../../app/modules/dynamic-module/dynamic-list/components/loading/ListLoading";
import clsx from "clsx";
import {usePageData} from "../../../_metronic/layout/core";
import {useWalletView} from "../../../app/modules/wallet-profile/WalletViewProvider.tsx";
import {AxiosService} from "../../../app/servicies/axios-service.tsx";

type Props = {
    currentWalletId?: string
}

const steps = [
    [
        {
            id: 1,
            name: 'Detail',
            description: 'Enter Detail',
        },
        {
            id: 2,
            name: 'Confirm',
        },
    ]
];

const Send: FC<Props> = ({currentWalletId}) => {
    const stepperRef = useRef<HTMLDivElement | null>(null);
    const {currentWallet} = useWalletView();
    const stepper = useRef<StepperComponent | null>(null);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const {setManageSend}  = usePageData();
    const {app, app_account}  = useApp();
    const [currency] = useState('$');

    const [isLoading, setLoader] = useState(false);
    const [error, setError] = useState('');
    const [accountStep] = useState(steps[0]);
    const [value, setInputValue] = useState({
        payment_type:0
    }) as any;
    let tempVal = value as any;

    const onChange = (e:any) =>{
        const { name, value } = e.target;
        setInputValue((prev:any) => ({
            ...prev,
            [name]: value,
        }));
    };

    const getActiveParents = function (inputValue2:any){
        if (!tempVal.receiving_address) {
            notify('warning', 'Please enter receiver\'s wallet address:')
        }
        else if (!tempVal.otp_code) {
            notify('warning', 'Please enter OTP code:')
        }
        else if (!tempVal.password) {
            notify('warning', 'Please enter your password:')
        }
        else if (!tempVal.amount) {
            notify('warning', 'Enter the amount you wish to send')
        }
        else{
            setLoader(true);
            setError('');
            sendData('process-transfer', inputValue2).then((resp: any) => {
                setLoader(false);
                notify('success', resp.message)
                stepper.current?.goNext();
            }, (resp: any) => {
                setLoader(false);
                setError(resp.data?.error??resp.data?.message);
                notify('error', resp.data?.message)
            })
        }
    };

    const generateOTP = () => {
        setLoader(true);
        setError('');
        sendData('generate-transfer-otp', tempVal).then((resp: any) => {
            setLoader(false);
            notify('success', resp.message)
        }, (resp: any) => {
            setLoader(false);
            setError(resp.data?.error??resp.data?.message);
            notify('error', resp.data?.message)
        })
    };

    useEffect(()=>{
        if (currentWallet.id){
            setInputValue((prev:any) => ({
                ...prev,
                wallet_id: currentWallet.id,
                network_fee: 0,
                amount: 50,
            }));
        }
    }, [currentWallet]);

    const loadStepper = () => {
        stepper.current = StepperComponent.createInsance(stepperRef.current as HTMLDivElement)
        window.KTComponents.init()
        window.KTWidgets.init()
    };

    const prevStep = () => {
        if (!stepper.current) {
            return
        }
        stepper.current?.goPrev();
    };

    const submitStep = (e:any) => {
        e.preventDefault();
        const inputValue2 = AxiosService.serialize(e.target, tempVal, false);
        if (!stepper.current) {
            return
        }
        if (stepper.current?.currentStepIndex !== stepper.current?.totalStepsNumber) {
            if (stepper.current?.currentStepIndex===1){
                getActiveParents(inputValue2);
            }
            else{
                stepper.current?.goNext()
            }
            if (stepper.current?.currentStepIndex){
                setTimeout(()=>{
                    if (stepper.current instanceof StepperComponent) {
                        setCurrentStepIndex(stepper?.current?.currentStepIndex ? stepper.current.currentStepIndex : 0);
                    }
                })
            }
        }
        else {
            stepper.current?.goto(1);
            setManageSend()
        }
    };

    useEffect(() => {
        if (!stepperRef.current) {
            return
        }
        loadStepper()
    }, [stepperRef]);

    return ( <>
            <div className='modal fade show d-block'
                 id='kt_modal_create_schedule'
                 role='dialog'
                 tabIndex={-1}
                 aria-modal='true'>
                <style dangerouslySetInnerHTML={{__html:'.stepper [data-kt-stepper-element=content].current, .stepper [data-kt-stepper-element=info].current {\n' +
                        '        display: flex;  min-height: 50vh;max-height: 60vh; overflow-x:scroll;}'}}>
                </style>
                <div className='modal-dialog modal-dialog-centered mw-900px'>
                    <div className='modal-content'>
                        <div className='modal-header'>
                            <h2>Send {currentWallet.wallet_type.name} <KTIcon iconName='arrow-up-right' iconType='solid' className='fs-2' /></h2>
                            <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={setManageSend}>
                                <KTSVG path='assets/media/icons/duotune/arrows/arr061.svg' className='svg-icon-1' />
                            </div>
                        </div>
                        <div className='modal-body py-lg-10 px-lg-10'>
                            {error?<div className="alert alert-danger">
                                <p className="mb-0" dangerouslySetInnerHTML={{__html: error}}></p>
                            </div>:''}
                            <div ref={stepperRef} className='stepper stepper-pills stepper-column d-flex flex-column flex-xl-row flex-row-fluid' id='kt_modal_create_app_stepper'>
                                <div className='d-none justify-content-center justify-content-xl-start flex-row-auto w-100 w-xl-300px'>
                                    <div className='stepper-nav ps-lg-10'>
                                        {accountStep.map((step:any, index:any)=>{
                                            return <div key={index} className={clsx('stepper-item', {'current': index===0})} data-kt-stepper-element='nav'>
                                                <div className='stepper-line w-40px' />

                                                <div className='stepper-icon w-40px h-40px'>
                                                    <i className='stepper-check fas fa-check' />
                                                    <span className='stepper-number'>{step.id}</span>
                                                </div>

                                                <div className='stepper-label'>
                                                    <h3 className='stepper-title'>{step.name}</h3>
                                                    {step.description && <div className='stepper-desc'>{step.description}</div>}
                                                </div>
                                            </div>
                                        })}
                                    </div>
                                </div>
                                <div className='flex-row-fluid py-lg-5 px-lg-15'>
                                    <form onSubmit={submitStep} className='form' noValidate id='kt_modal_create_app_form'>
                                        <div className={currentStepIndex<=1 ? 'current':''} data-kt-stepper-element='content'>
                                            <div className='w-100'>
                                                <p className="font-body font-bold text-xs whitespace-pre-wrap"
                                                   style={{marginTop:"0px", marginBottom: "0px", textAlign: "left", color: "rgb(66, 74, 87)"}}>
                                                    Available Wallet balance is: <b>{currentWallet.conversions?.wallet_currency_code} {currentWallet.conversions?.wallet_balance} ({currentWallet.conversions?.wallet_worth} {currentWallet.conversions?.currency_code})</b></p>
                                                <p className="font-body text-xs whitespace-pre-wrap"
                                                   style={{marginTop: "10px", marginBottom: "40px", textAlign: "left", color: "rgb(66, 74, 87)"}}>Use
                                                    the form below to send out from your wallet instantly.</p>

                                                <div className="btn d-flex py-6 px-4 btn btn-info w-100" onClick={generateOTP}>
                                                    <KTIcon iconName='key' iconType='solid' className='fs-2' />
                                                    2FA: Tap to Generate OTP!
                                                </div>

                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Receiver's Wallet Destination:</label>
                                                    <select className={clsx('form-control form-control-solid mb-3 mb-lg-0',)}
                                                        name='payment_type' required={true} onChange={onChange}>
                                                        <option value="0">External</option>
                                                        <option value="1">{ app.app_name } Wallet</option>
                                                    </select>
                                                </div>
                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Amount to Send (in {app_account?.default_currency}):</label>
                                                    <input type="number"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='amount'
                                                           onChange={onChange}
                                                           defaultValue='50'
                                                           autoComplete='off'/>
                                                </div>
                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Receiver's { currentWallet.wallet_type.name } Wallet Address:</label>
                                                    <input type="text"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='receiving_address'
                                                           onChange={onChange}
                                                           autoComplete='off'/>
                                                </div>
                                                {
                                                    value.payment_type != 1 && <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Network
                                                        Fee:</label>
                                                    <select
                                                        className={clsx('form-control form-control-solid mb-3 mb-lg-0',)}
                                                        name='network_fee' required={true} onChange={onChange}>
                                                        <option value="0">Regular</option>
                                                        <option value="1">Priority</option>
                                                    </select>
                                                </div>
                                                }
                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Please Enter Generated OTP:</label>
                                                    <input type="text"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='otp_code'
                                                           onChange={onChange}
                                                           autoComplete='off'/>
                                                </div>
                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>For Security Reasons, Please Enter Your Password :</label>
                                                    <input type="password"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='password'
                                                           onChange={onChange}
                                                           defaultValue={""}
                                                           autoComplete='off'/>
                                                </div>
                                            </div>
                                        </div>
                                        <div className={currentStepIndex===2 ? 'current':''}  data-kt-stepper-element='content'>
                                            <div className='w-100 text-center'>
                                                <h1 className='fw-bolder text-dark mb-3'>Thank You!</h1>

                                                <div className='text-center px-4 py-15'>
                                                    <img src={toAbsoluteUrl('assets/media/illustrations/misc/upgrade.svg')}
                                                         alt='' className='mh-100px'/>
                                                </div>

                                                <div className='text-muted fw-bold fs-3'>
                                                    Payment Processed Successfully!!!
                                                </div>
                                            </div>
                                        </div>

                                        <div className='d-flex flex-stack pt-10'>
                                            <div className='me-2'>
                                                <button
                                                    onClick={prevStep}
                                                    type='button'
                                                    className='btn btn-lg btn-light-primary me-3'
                                                    data-kt-stepper-action='previous'
                                                >
                                                    <KTSVG path='assets/media/icons/duotune/arrows/arr063.svg'
                                                        className='svg-icon-4 me-1'/>
                                                    Back
                                                </button>
                                            </div>

                                            <div>
                                                <button type='submit' className='btn btn-lg btn-primary me-3'>
                                                  <span className='indicator-label'>
                                                    {currentStepIndex<=1 && 'Continue'}
                                                      {currentStepIndex===2 && 'Close'}
                                                      <KTSVG
                                                          path='assets/media/icons/duotune/arrows/arr064.svg'
                                                          className='svg-icon-3 ms-2 me-0'
                                                      />
                                                  </span>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                    {isLoading && <ListLoading/>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* begin::Modal Backdrop */}
            <div className='modal-backdrop fade show' />
            {/* end::Modal Backdrop */}
        </>
    )
};

export {Send}
