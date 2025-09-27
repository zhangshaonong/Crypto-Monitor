import QRCode from 'qrcode';
import { QRStyle, QRResult } from '../types';

/**
 * QRコードを生成する関数
 */
export async function generateQRCode(
  content: string,
  style: QRStyle,
  id?: string
): Promise<QRResult> {
  try {
    // QRコードのオプション設定
    const options = {
      width: style.size,
      margin: 2,
      color: {
        dark: style.foregroundColor,
        light: style.backgroundColor
      },
      errorCorrectionLevel: 'M' as const
    };

    // QRコードをcanvasに生成
    const canvas = document.createElement('canvas');
    await QRCode.toCanvas(canvas, content, options);

    // 枠線とロゴを追加
    const finalCanvas = await addBorderAndLogo(canvas, style);
    
    // Data URLを取得
    const dataUrl = finalCanvas.toDataURL('image/png');

    return {
      id: id || generateId(),
      content,
      dataUrl,
      style,
      createdAt: new Date()
    };
  } catch (error) {
    console.error('QRコード生成エラー:', error);
    throw new Error('QRコードの生成に失敗しました');
  }
}

/**
 * 複数のQRコードを批量生成する関数
 */
export async function generateMultipleQRCodes(
  contents: string[],
  style: QRStyle
): Promise<QRResult[]> {
  const results: QRResult[] = [];
  
  for (let i = 0; i < contents.length; i++) {
    const content = contents[i].trim();
    if (content) {
      try {
        const qr = await generateQRCode(content, style, `qr-${i + 1}`);
        results.push(qr);
      } catch (error) {
        console.error(`QRコード生成エラー (${i + 1}):`, error);
        // エラーが発生しても他のQRコードの生成を続行
      }
    }
  }
  
  return results;
}

/**
 * 枠線とロゴを追加する関数
 */
async function addBorderAndLogo(
  qrCanvas: HTMLCanvasElement,
  style: QRStyle
): Promise<HTMLCanvasElement> {
  const finalSize = style.size + (style.borderWidth * 2);
  const canvas = document.createElement('canvas');
  canvas.width = finalSize;
  canvas.height = finalSize;
  
  const ctx = canvas.getContext('2d')!;
  
  // 背景色で塗りつぶし
  ctx.fillStyle = style.backgroundColor;
  ctx.fillRect(0, 0, finalSize, finalSize);
  
  // 枠線を描画
  if (style.borderWidth > 0) {
    ctx.strokeStyle = style.borderColor;
    ctx.lineWidth = style.borderWidth;
    ctx.strokeRect(
      style.borderWidth / 2,
      style.borderWidth / 2,
      finalSize - style.borderWidth,
      finalSize - style.borderWidth
    );
  }
  
  // QRコードを中央に配置
  ctx.drawImage(
    qrCanvas,
    style.borderWidth,
    style.borderWidth,
    style.size,
    style.size
  );
  
  // ロゴを追加（もしあれば）
  if (style.logo) {
    await addLogoToCanvas(ctx, style.logo, finalSize);
  }
  
  return canvas;
}

/**
 * ロゴをcanvasに追加する関数
 */
async function addLogoToCanvas(
  ctx: CanvasRenderingContext2D,
  logoBase64: string,
  canvasSize: number
): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const logoSize = Math.min(canvasSize * 0.2, 50); // ロゴサイズを制限
      const x = (canvasSize - logoSize) / 2;
      const y = (canvasSize - logoSize) / 2;
      
      // 白い背景を追加（ロゴの視認性向上）
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x - 4, y - 4, logoSize + 8, logoSize + 8);
      
      // ロゴを描画
      ctx.drawImage(img, x, y, logoSize, logoSize);
      resolve();
    };
    img.onerror = () => reject(new Error('ロゴの読み込みに失敗しました'));
    img.src = logoBase64;
  });
}

/**
 * ユニークIDを生成する関数
 */
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * QRコードをダウンロードする関数
 */
export function downloadQRCode(qr: QRResult, filename?: string): void {
  const link = document.createElement('a');
  link.download = filename || `qr-${qr.id}.png`;
  link.href = qr.dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * 複数のQRコードをZIPでダウンロードする関数
 */
export async function downloadMultipleQRCodes(qrs: QRResult[]): Promise<void> {
  const JSZip = (await import('jszip')).default;
  const { saveAs } = await import('file-saver');
  
  const zip = new JSZip();
  
  qrs.forEach((qr, index) => {
    // Data URLからbase64データを抽出
    const base64Data = qr.dataUrl.split(',')[1];
    zip.file(`qr-${index + 1}-${qr.id}.png`, base64Data, { base64: true });
  });
  
  const content = await zip.generateAsync({ type: 'blob' });
  saveAs(content, `qr-codes-${Date.now()}.zip`);
}

/**
 * 文字列がURLかどうかを判定する関数
 */
export function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
}

/**
 * QRコードの内容を検証する関数
 */
export function validateQRContent(content: string): { isValid: boolean; error?: string } {
  if (!content.trim()) {
    return { isValid: false, error: 'コンテンツが空です' };
  }
  
  if (content.length > 2000) {
    return { isValid: false, error: 'コンテンツが長すぎます（2000文字以内）' };
  }
  
  return { isValid: true };
}