function downloadShader() {
  const link = document.createElement("a");
  link.href = "./HyperRTX_Shader_v1.4.0.mcpack";
  link.download = "HyperRTX_Shader_v1.4.0.mcpack";
  document.body.appendChild(link);
  link.click();
  link.remove();
}
