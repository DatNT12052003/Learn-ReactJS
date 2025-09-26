import React, { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";

class About extends Component {
    render() {
        return (
            <div className="section-share section-about">
                <div className="section-about-header">Truyền thông nói về Hello Kanasura</div>
                <div className="section-about-content">
                    <div className="content-left">
                        <iframe
                            width="100%"
                            height="400px"
                            src="https://www.youtube.com/embed/09UOGWk1e4g?list=RD09UOGWk1e4g"
                            title="[Vietsub] BỐN BỂ ƯỚC THỀ || OST TÂN THỦY HỬ - TNK"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                    <div className="content-right">
                        <p>Lyrics:</p>
                        <p className="lyris">
                            Giang sơn đẹp như tranh vẽ ... Bóng anh hùng hào kiệt khuất gần xa ... Hiệp nghĩa như chén rượu nồng cay , trang nam tử
                            uống bừng nhiệt huyết ... Giang sơn đẹp như tranh vẽ ! Bóng anh hùng hào kiệt khuất gần xa ... Hiệp nghĩa như chén rượu
                            nồng cay , trang nam tử uống bừng nhiệt huyết ... Sơn trại hơn cả nhà ta , đốt đèn đem rượu duyệt ba quân . Huynh đệ thân
                            hơn cả tình thân ... Kiếp trước đời sau cùng tương trợ ... Anh hùng thảo mang khả ái ... Ra là quân tinh hạ giới , bình
                            thư tầm thường như vậy ... Lại là bí quyết cứu thế giúp đời... Đời người như thủy bạc ... Tình nghĩa đón đưa đôi bờ...
                            Trời đất gói trong sơn trại ... Huynh đệ bốn bể một lời thề ! Sơn trại hơn gia đình . Đốt đèn đem rượu khao ba quân ...
                            Huynh đệ hơn tình ruột thịt . Đời này kiếp sau cùng tương trợ . Anh hùng thảo mang khả ái ... Ra là quân tình hạ giới ...
                            Bình thư ngoạ xá tầm thường ... Lại là bí quyết cứu dân độ thế . Đời người như thuỷ bạc ... Tình nghĩa đón đưa đôi bờ .
                            Trời đất gói trong sơn trại ... Bốn bể huynh đệ một lời thề ... Bốn bể huynh đệ một lời thề ...
                        </p>
                    </div>
                </div>
            </div>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        isLoggedIn: state.user.isLoggedIn,
        language: state.app.language,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(About);
