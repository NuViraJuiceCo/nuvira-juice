import UIKit
import WebKit

@main final class PreviewApp: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication, configurationForConnecting session: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: "Merch", sessionRole: session.role)
        configuration.delegateClass = PreviewScene.self
        return configuration
    }
}
final class PreviewScene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: scene)
        self.window = window
        window.rootViewController = UINavigationController(rootViewController: MerchScreen())
        window.makeKeyAndVisible()
    }
}

final class MerchScreen: UIViewController, WKNavigationDelegate {
    private let web = WKWebView()
    private let origin = URL(string: "https://nuvirajuice.com")!
    private let previewPath = "/api/apps/69d48d0c39891f7945481152/functions/resolveShopifyCartPermalink"
    private var signingIn = false
    private var attempted = false

    override func viewDidLoad() {
        super.viewDidLoad()
        title = "NuVira Goods"
        view.backgroundColor = .systemBackground
        navigationItem.rightBarButtonItem = UIBarButtonItem(title: "Preview", style: .plain, target: self, action: #selector(openPreview))
        navigationItem.leftBarButtonItem = UIBarButtonItem(title: "Account", style: .plain, target: self, action: #selector(openLogin))
        web.navigationDelegate = self
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)
        NSLayoutConstraint.activate([web.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            web.bottomAnchor.constraint(equalTo: view.bottomAnchor), web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor)])
        openPreview()
    }
    @objc private func openLogin() {
        signingIn = true
        let stateFile = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("preview-state.txt")
        try? "Customer sign-in required".write(to: stateFile, atomically: true, encoding: .utf8)
        web.load(URLRequest(url: origin.appendingPathComponent("login")))
    }
    @objc private func openPreview() {
        signingIn = false
        attempted = false
        var link = URLComponents(url: origin.appendingPathComponent(previewPath), resolvingAgainstBaseURL: false)!
        link.queryItems = [URLQueryItem(name: "view", value: "merch-preview")]
        web.load(URLRequest(url: link.url!))
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard let url = webView.url, url.scheme == "https", url.host == origin.host else { return }
        if signingIn && ["/shop", "/account", "/"].contains(url.path) { openPreview(); return }
        guard url.path == previewPath else { return }
        checkForm()
    }
    private func checkForm() {
        guard web.url?.host == origin.host, web.url?.path == previewPath, !attempted else { return }
        web.evaluateJavaScript("document.querySelector('#status')?.textContent") { [weak self] value, _ in
            guard let self, self.web.url?.path == self.previewPath, let text = value as? String else { return }
            if text.contains("Checking account") {
                DispatchQueue.main.asyncAfter(deadline: .now()+0.5) { self.checkForm() }
            } else if text.contains("Sign in to NuVira") {
                self.openLogin()
            } else if ["Your at-cost pricing","Retail pricing"].contains(text) {
                self.runDeviceCheck(tier: text)
            }
        }
    }
    // Device QA drives the visible form; prices always come from the signed-in service.
    private func runDeviceCheck(tier: String) {
        let env = ProcessInfo.processInfo.environment
        guard let address = env["MERCH_QA_ADDRESS"], let city = env["MERCH_QA_CITY"],
              let state = env["MERCH_QA_STATE"], let zip = env["MERCH_QA_ZIP"] else { return }
        attempted = true
        let script = """
        const pick=(id,label)=>{const el=document.getElementById(id);const opt=Array.from(el.options).find(x=>x.text===label);if(!opt)throw Error('Unavailable selection');el.value=opt.value;el.dispatchEvent(new Event('change',{bubbles:true}))};
        pick('product','Heavyweight Logo Tee');pick('variant','Ecru · M');
        const f=document.querySelector('form');for(const [key,val] of Object.entries(destination)){f.elements.namedItem(key).value=val}
        f.requestSubmit();
        for(let i=0;i<100;i++){await new Promise(r=>setTimeout(r,200));const text=document.querySelector('output').textContent;if(text.includes('Total  $'))return text}
        throw Error('Quote unavailable')
        """
        Task { @MainActor in
        let result = try? await web.callAsyncJavaScript(script, arguments: ["destination":["address1":address,"city":city,"provinceCode":state,"zip":zip]],
            in: nil, contentWorld: .page)
            guard let text = result as? String else { return }
            let file = FileManager.default.urls(for:.documentDirectory,in:.userDomainMask)[0].appendingPathComponent("quote-check.txt")
            try? (tier+"\n"+text).write(to:file, atomically:true, encoding:.utf8)
        }
    }
}
