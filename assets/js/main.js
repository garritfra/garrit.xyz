import ctf from "./modules/ctf";
import editShortcuts from "./modules/edit";
import randomPost from "./modules/random-post";
import share from "./modules/share";
import snow from "./modules/snow";
import tagRedirect from "./modules/tag-redirect";

for (const init of [ctf, editShortcuts, randomPost, share, snow, tagRedirect]) {
	try {
		init();
	} catch (error) {
		console.error(error);
	}
}
