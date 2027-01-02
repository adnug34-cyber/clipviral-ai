
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Gunakan metode POST."
    });
  }

  const { url, permissionConfirmed } = req.body || {};

  if (!url) {
    return res.status(400).json({
      success: false,
      message: "URL YouTube wajib diisi."
    });
  }

  let videoUrl;

  try {
    videoUrl = new URL(url);
  } catch {
    return res.status(400).json({
      success: false,
      message: "URL tidak valid."
    });
  }

  const allowedHosts = [
    "youtube.com",
    "www.youtube.com",
    "youtu.be",
    "m.youtube.com"
  ];

  if (!allowedHosts.includes(videoUrl.hostname)) {
    return res.status(400).json({
      success: false,
      message: "URL harus berasal dari YouTube."
    });
  }

  if (permissionConfirmed !== true) {
    return res.status(403).json({
      success: false,
      status: "permission_pending",
      message: "Izin penggunaan video belum dikonfirmasi."
    });
  }

  return res.status(200).json({
    success: true,
    status: "project_ready",
    message: "Proyek siap masuk tahap persiapan render.",
    format: "9:16",
    duration: 45,
    rendering: false
  });
};
