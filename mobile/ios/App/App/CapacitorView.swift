import SwiftUI
import Capacitor
import WebKit

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        GlobViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

// Glob: the web view gets the iOS edge swipe for back/forward, like Safari.
// Every page change in the app is a hash change, so the swipe walks the app's own history.
class GlobViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        // Always start from the newest site: drop the web cache so an old index.html is never shown.
        WKWebsiteDataStore.default().removeData(ofTypes: [WKWebsiteDataTypeDiskCache, WKWebsiteDataTypeMemoryCache], modifiedSince: .distantPast) { [weak self] in self?.webView?.reloadFromOrigin() }
        webView?.allowsBackForwardNavigationGestures = true
        hideKeyboardAccessoryBar()
        webView?.allowsLinkPreview = false
        // pull down at the top of any page to load the newest news (reloads the same page)
        let rc = UIRefreshControl()
        rc.tintColor = .systemGray
        rc.addTarget(self, action: #selector(pullToRefresh(_:)), for: .valueChanged)
        webView?.scrollView.refreshControl = rc
    }

    @objc private func pullToRefresh(_ rc: UIRefreshControl) {
        webView?.reloadFromOrigin()   // skip the phone's cache, always the newest site
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) { rc.endRefreshing() }
    }

    // No ↑ ↓ ✓ bar above the keyboard (Safari's form bar), so typing in search looks like a native app.
    // The web view's content view gets a small subclass whose inputAccessoryView is nil.
    private func hideKeyboardAccessoryBar() {
        guard let content = webView?.scrollView.subviews.first(where: { String(describing: type(of: $0)).hasPrefix("WKContent") }) else { return }
        let base: AnyClass = type(of: content)
        let name = "\(NSStringFromClass(base))_GlobNoBar"
        var cls: AnyClass? = NSClassFromString(name)
        if cls == nil, let c = objc_allocateClassPair(base, name, 0) {
            let none: @convention(block) (AnyObject) -> AnyObject? = { _ in nil }
            let sel = #selector(getter: UIResponder.inputAccessoryView)
            if let m = class_getInstanceMethod(UIView.self, sel) {
                class_addMethod(c, sel, imp_implementationWithBlock(none), method_getTypeEncoding(m))
            }
            objc_registerClassPair(c)
            cls = c
        }
        if let c = cls { object_setClass(content, c) }
    }
}
