namespace pharaoh_moto_club.Dtos {
    public class ChangePasswordDto {
        public required string CurrentPassword { get; set; }
        public required string NewPassword { get; set; }
    }
}
