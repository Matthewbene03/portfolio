import * as color from "../color"

const appTheme = {
    color: {
        colorPrimary: color.colorPrimary,
        colorInfo: color.colorInfo,
        colorError: color.colorError,
        colorSuccess: color.colorSuccess,
        colorLink: color.colorLink,
        colorBgBase: color.colorBgBase,
        colorTextBase: color.colorTextBase,
    },
    // minWidth: 0 e overflowX: 'clip' permitem que filhos flexíveis (como carrosséis)
    // encolham sem forçar rolagem horizontal em telas estreitas.
    contentStyle: {
        flex: 1,
        width: '100%',
        minWidth: 0,
    },
    layoutStyle: {
        minHeight: '100vh',
        width: '100%',
        overflowX: 'clip',
    },
    homeSection: {
        width: '100%',
        minHeight: '100vh',
        padding: '0px clamp(24px, 10.42vw, 150px)',
        margin: '0 auto',
        color: color.colorTextBase,
    },
    homeSectionTexto: {
        width: '40%',
        color: color.colorTextBase,
    },
    homeSectionImagem: {
        width: '60%',
        minWidth: 0,
        height: 'calc(100vh - 100px)',
        margin: '0 auto',
    },
    sobreSection: {
        width: '100%',
        padding: '110px clamp(24px, 10.42vw, 150px)',
        color: color.colorTextBase,
    },
    sobreSectionTexto: {
        width: '40%',
        color: color.colorTextBase,
    },
    sobreSectionCard: {
        width: '60%',
        minWidth: 0,
        margin: '0 auto',
    },
    tecnologiaSection: {
        width: '100%',
        padding: '0px clamp(24px, 10.42vw, 150px)',
        margin: '50px auto',
        color: color.colorTextBase,
    },
    projetoSection: {
        width: '100%',
        padding: '110px clamp(24px, 10.42vw, 150px)',
        margin: '50px auto',
        color: color.colorTextBase,
    },
    contatoSection: {
        width: '100%',
        padding: '20px clamp(24px, 10.42vw, 150px)',
        margin: '50px auto',
        color: color.colorTextBase,
    },
    contatoSectionTexto: {
        flex: 1,
        color: color.colorTextBase,
    },
    contatoSectionContatos: {
        flex: 1,
        margin: '0 auto',
    },
}

export default appTheme;