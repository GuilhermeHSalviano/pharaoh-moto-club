using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using My.Exceptions;
using pharaoh_moto_club.Models;

namespace Services {
    public class ChangePasswordService {
        private readonly AppDbContext _context;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public ChangePasswordService(AppDbContext context, IHttpContextAccessor httpContextAccessor) {
            _context = context;
            _httpContextAccessor = httpContextAccessor;
        }

        public async Task ChangePasswordAsync(string currentPassword, string newPassword) {
            var memberIdClaim = _httpContextAccessor.HttpContext?.User
                .FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (!int.TryParse(memberIdClaim, out var memberId)) {
                throw new MemberNotAllowed("Não foi possível identificar o membro autenticado.");
            }

            var member = await _context.Members
                .FirstOrDefaultAsync(candidate => candidate.MemberId == memberId);

            if (member?.Password is null || !BCrypt.Net.BCrypt.Verify(currentPassword, member.Password)) {
                throw new MemberNotAllowed("A senha atual está incorreta.");
            }

            member.Password = BCrypt.Net.BCrypt.HashPassword(newPassword);
            await _context.SaveChangesAsync();
        }
    }
}
