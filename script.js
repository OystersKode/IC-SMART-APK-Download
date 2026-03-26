document.addEventListener('DOMContentLoaded', () => {
    // The intended filename of the APK to host
    const apkFileName = 'IC-SMART-2026.apk';
    
    // Construct the absolute URL to the APK based on the current page's URL
    const currentUrl = window.location.href;
    const baseUrl = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
    
    // Calculate the APK URL dynamically so that wherever it's hosted, the links work
    const apkUrl = baseUrl ? baseUrl + apkFileName : currentUrl + '/' + apkFileName;

    const directUrlElement = document.getElementById('direct-url');
    const downloadLinkElement = document.getElementById('download-link');
    
    // Decide the QR target URL (if opened via file:// as a local test, it won't work perfectly on mobile,
    // so we set a dummy URL if not on http/https)
    let qrTargetUrl = apkUrl;

    if (window.location.protocol.startsWith('http')) {
        // We are on a real server
        directUrlElement.textContent = apkUrl;
        directUrlElement.href = apkUrl;
        downloadLinkElement.href = apkUrl;
    } else {
        // Fallback for local testing via file system
        qrTargetUrl = 'https://example.com/IC-SMART-2026.apk'; // Placeholder for testing scan
        directUrlElement.textContent = apkFileName + " (Upload to a server to get a full accessible URL)";
        directUrlElement.href = apkFileName;
    }

    // Generate QR Code dynamically targeting the APK URL
    const qrcontainer = document.getElementById("qrcode");
    
    new QRCode(qrcontainer, {
        text: qrTargetUrl,
        width: 180,
        height: 180,
        colorDark : "#0a4f48",  // Using primary theme color
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
});
