import React, { Component } from "react";
import { connect } from "react-redux";
import "./DoctorExtraInfo.scss";
import moment from "moment";
import localizetion from "moment/locale/vi";

import { FormattedMessage } from "react-intl";
import { LANGUAGES } from "../../../utils";

import NumberFormat from "react-number-format";

import { getExtraInfoDoctorById } from "../../../services/userService";

class DoctorExtraInfo extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isShowDetailInfo: false,
            extraInfo: {},
        };
    }

    async componentDidMount() {
        this.setState({});
    }

    async componentDidUpdate(prevProps, prevState, snapshot) {
        if (prevProps.language !== this.props.language) {
        }
        if (this.props.doctorIdFromParent !== prevProps.doctorIdFromParent) {
            let res = await getExtraInfoDoctorById(this.props.doctorIdFromParent);
            if (res && res.errCode === 0) {
                this.setState({
                    extraInfo: res.data,
                });
            }
        }
    }

    showHideDetailInfo = (status) => {
        this.setState({
            isShowDetailInfo: status,
        });
    };

    render() {
        let { isShowDetailInfo, extraInfo } = this.state;
        let { language } = this.props;
        console.log("kanasura check: ", this.state);
        return (
            <div className="doctor-extra-info-container">
                <div className="content-up">
                    <div className="text-address">
                        <FormattedMessage id="patient.extra-info-doctor.address" />
                    </div>
                    <div className="name-clinic"> {extraInfo && extraInfo.nameClinic ? extraInfo.nameClinic : ""}</div>
                    <div className="detail-address">
                        {extraInfo && extraInfo.addressClinic ? extraInfo.addressClinic : ""}
                    </div>
                </div>
                <div className="content-down">
                    {isShowDetailInfo === false && (
                        <div className="title-detail">
                            <FormattedMessage id="patient.extra-info-doctor.price" />:{" "}
                            {extraInfo && extraInfo.priceData && language === LANGUAGES.VI && (
                                <NumberFormat
                                    className="currency"
                                    value={extraInfo.priceData.valueVi}
                                    displayType={"text"}
                                    thousandSeparator={true}
                                    suffix={" đ"}
                                />
                            )}
                            {extraInfo && extraInfo.priceData && language === LANGUAGES.EN && (
                                <NumberFormat
                                    className="currency"
                                    value={extraInfo.priceData.valueEn}
                                    displayType={"text"}
                                    thousandSeparator={true}
                                    suffix={" $"}
                                />
                            )}
                            .
                            <span className="see-detail" onClick={() => this.showHideDetailInfo(true)}>
                                <FormattedMessage id="patient.extra-info-doctor.detail" />
                            </span>
                        </div>
                    )}
                    {isShowDetailInfo === true && (
                        <React.Fragment>
                            <div className="title-price">
                                <FormattedMessage id="patient.extra-info-doctor.price" />
                            </div>
                            <div className="detail-info">
                                <span className="left">
                                    <FormattedMessage id="patient.extra-info-doctor.price" />:
                                </span>
                                <span className="right">
                                    {extraInfo && extraInfo.priceData && language === LANGUAGES.VI && (
                                        <NumberFormat
                                            className="currency"
                                            value={extraInfo.priceData.valueVi}
                                            displayType={"text"}
                                            thousandSeparator={true}
                                            suffix={" đ"}
                                        />
                                    )}
                                    {extraInfo && extraInfo.priceData && language === LANGUAGES.EN && (
                                        <NumberFormat
                                            className="currency"
                                            value={extraInfo.priceData.valueEn}
                                            displayType={"text"}
                                            thousandSeparator={true}
                                            suffix={" $"}
                                        />
                                    )}
                                </span>
                                <div className="note">{extraInfo && extraInfo.note ? extraInfo.note : ""}</div>
                            </div>

                            <div className="payment">
                                <FormattedMessage id="patient.extra-info-doctor.payment" />:{" "}
                                {language === LANGUAGES.VI ? (
                                    <>{extraInfo && extraInfo.paymentData ? extraInfo.paymentData.valueVi : ""}</>
                                ) : (
                                    <>{extraInfo && extraInfo.paymentData ? extraInfo.paymentData.valueEn : ""}</>
                                )}
                            </div>
                            <div>
                                <span className="hide-btn" onClick={() => this.showHideDetailInfo(false)}>
                                    <FormattedMessage id="patient.extra-info-doctor.hide-price" />
                                </span>
                            </div>
                        </React.Fragment>
                    )}
                </div>
            </div>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        language: state.app.language,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(DoctorExtraInfo);
