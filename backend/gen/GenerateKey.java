import java.security.SecureRandom;
import java.util.Base64;

public class GenerateKey {
    public static void main(String[] args) {
        // 64 bytes = 512 bits -> more than enough for HS256 (>=256 bits required)
        byte[] key = new byte[64];
        new SecureRandom().nextBytes(key);
        String base64 = Base64.getEncoder().encodeToString(key);
        System.out.println(base64);
    }
}
