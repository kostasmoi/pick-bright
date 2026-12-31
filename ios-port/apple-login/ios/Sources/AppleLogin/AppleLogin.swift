import AuthenticationServices
import Capacitor
import CryptoKit

/// Shows the iOS "Sign in with Apple" sheet and hands the identity token to the web code, which signs in at Supabase with it.
@objc(AppleLogin)
public class AppleLogin: CAPPlugin, CAPBridgedPlugin, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    public let identifier = "AppleLogin"
    public let jsName = "AppleLogin"
    public let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "authorize", returnType: CAPPluginReturnPromise)]
    private var pending: CAPPluginCall?

    /// nonce: the random text that is later given to Supabase. Apple gets its SHA-256.
    @objc func authorize(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.pending == nil else { call.reject("busy", "BUSY"); return }
            self.pending = call
            let request = ASAuthorizationAppleIDProvider().createRequest()
            request.requestedScopes = [.fullName, .email]
            request.nonce = SHA256.hash(data: Data(call.getString("nonce", "").utf8)).map { String(format: "%02x", $0) }.joined()
            let controller = ASAuthorizationController(authorizationRequests: [request])
            controller.delegate = self
            controller.presentationContextProvider = self
            controller.performRequests()
        }
    }

    public func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return bridge?.webView?.window ?? ASPresentationAnchor()
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        let call = pending
        pending = nil
        guard let id = authorization.credential as? ASAuthorizationAppleIDCredential,
              let data = id.identityToken, let token = String(data: data, encoding: .utf8) else {
            call?.reject("no token", "NO_TOKEN")
            return
        }
        // Apple gives the name only the first time.
        let name = [id.fullName?.givenName, id.fullName?.familyName].compactMap { $0 }.joined(separator: " ")
        // The code is used once, to end the link with Apple when the account is deleted.
        let code = id.authorizationCode.flatMap { String(data: $0, encoding: .utf8) } ?? ""
        call?.resolve(["token": token, "name": name, "code": code])
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        let call = pending
        pending = nil
        call?.reject(error.localizedDescription, (error as? ASAuthorizationError)?.code == .canceled ? "CANCELED" : "FAILED")
    }
}
