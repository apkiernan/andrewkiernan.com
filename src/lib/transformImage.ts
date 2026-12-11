import { Jimp, JimpMime } from "jimp";

export type TransformedImg = { blur: string };

export const transformImage = async (data: Buffer): Promise<TransformedImg> => {
	try {
		const img = await Jimp.read(data);
		const base64 = await img.resize({ w: 32 }).blur(2).getBase64(JimpMime.jpeg);

		return {
			blur: base64,
		};
	} catch (err) {
		console.error(err);
		return {
			blur: "",
		};
	}
};
