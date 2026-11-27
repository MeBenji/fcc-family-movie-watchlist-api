export function authorizeModification(req, res, next) {
    const sourceUserId = Number(req.user.id);
    const targetUserId = Number(req.params.userId);
    
    const isParent = req.user.role === "parent";
    const isChild = req.user.role === "child";
    const isSelfTarget = sourceUserId === targetUserId;

    if (isParent || (isChild && isSelfTarget)) {
        return next();
    }

    res
        .status(403)
        .json({ "error": "Access denied" });
}
